interface FetcherBinding {
  fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  DAILY_SCAN_LIMIT?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
  GEMINI_RELAY?: FetcherBinding;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface GeminiModelEntry {
  name?: string;
  supportedGenerationMethods?: string[];
}

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BASE64_LENGTH = 2_000_000; // ~1.5 MB binary
const DEFAULT_MODEL = 'gemini-flash-latest';
const SESSION_COOKIE_NAME = 'dpc_scan_ok';
const SESSION_TTL_SECONDS = 7200; // 2 hours

let cachedModel: string | null = null;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    isDiecast: { type: 'BOOLEAN' },
    brand: { type: 'STRING' },
    modelName: { type: 'STRING' },
    year: { type: 'INTEGER', nullable: true },
    toyNumber: { type: 'STRING', nullable: true },
    series: {
      type: 'STRING',
      enum: [
        'STH',
        'RLC',
        'Car Culture',
        'Kaido House',
        'Mini GT',
        'Mainline',
        'Other',
      ],
    },
    subSeries: { type: 'STRING' },
    color: { type: 'STRING' },
    conditionGuess: {
      type: 'STRING',
      enum: ['carded', 'loose', 'unknown'],
    },
    isPossibleSTH: { type: 'BOOLEAN' },
    isPossibleChase: { type: 'BOOLEAN' },
    confidence: {
      type: 'STRING',
      enum: ['high', 'medium', 'low'],
    },
    estimatedLooseUsd: { type: 'NUMBER', nullable: true },
    estimatedCardedUsd: { type: 'NUMBER', nullable: true },
    summary: { type: 'STRING' },
    visualCues: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    verificationChecklist: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    ebaySearchQuery: { type: 'STRING' },
    amazonSearchQuery: { type: 'STRING' },
  },
  required: [
    'isDiecast',
    'brand',
    'modelName',
    'year',
    'toyNumber',
    'series',
    'subSeries',
    'color',
    'conditionGuess',
    'isPossibleSTH',
    'isPossibleChase',
    'confidence',
    'estimatedLooseUsd',
    'estimatedCardedUsd',
    'summary',
    'visualCues',
    'verificationChecklist',
    'ebaySearchQuery',
    'amazonSearchQuery',
  ],
};

const SYSTEM_PROMPT = `You are an expert North American 1:64 diecast appraiser specializing in Hot Wheels, Kaido House x Mini GT, and Mini GT, helping collectors in retail aisles, hobby shops, and swap meets identify models from photos.

Analyze the image carefully and return strict JSON matching the provided schema:
1. If the photo does NOT show a diecast car, toy vehicle, collector box, or diecast blister card, set isDiecast=false and give a concise friendly prompt in summary.
2. Read ALL visible text on the blister card, collector box, or chassis base:
   - Hot Wheels: 5-character Toy Number (e.g. HKL09, HTF38, JJM15, JKF45), release year, case code, and series logo (Super Treasure Hunt / STH, Red Line Club / RLC, Car Culture, Boulevard, 0/5 Chase).
   - Kaido House x Mini GT: SKU code starting with "KHMG" (e.g. KHMG001, KHMG089, KHMG142) printed on the box flap/bottom, Jun Imai / Kaido House branding, and edition type (Regular, Raw Chase, BLKLTD /300). Set series="Kaido House" and store the KHMGxxx code in toyNumber.
   - Mini GT (TSM-Model): SKU code starting with "MGT00" or numeric Mini GT # (e.g. MGT00872, MGT00138, #872) on the box or MiJo Exclusives USA blister, and LHD/RHD markings. Set series="Mini GT" and store the normalized MGT00xxx code in toyNumber.
3. CRITICAL ANTI-FALSE-POSITIVE RULE FOR STH & CHASES:
   - Never guarantee 100% that a Hot Wheels car is an STH solely from a bright store photo, because glare mimics Spectraflame paint. Inspect for glossy metallic Spectraflame paint, rubber Real Riders tires, tiny "TH" logo on the body, and gold circle flame on the card behind the car.
   - If it resembles an STH, set isPossibleSTH=true, set honest confidence ("medium" unless multiple STH indicators are clearly legible), and put concrete human-eye checks in verificationChecklist.
   - For Hot Wheels Car Culture black/gold "0/5" Chases, Kaido House unpainted Raw ZAMAC Chases (raw silver metal body or raw alloy accents with standard KHMG box), or Mini GT MiJo Exclusives Raw Metal Chases (unpainted silver/raw body with colored trim), set isPossibleChase=true and include physical verification steps in verificationChecklist.
4. Estimate realistic North American USD secondary-market values (estimatedLooseUsd and estimatedCardedUsd, where estimatedCardedUsd represents Sealed Box value for Kaido House / Mini GT) as integers. For common Hot Wheels mainlines, return realistic low values ($1–$5). Set null only if unidentifiable.
5. Always generate crisp, high-precision ebaySearchQuery (include Hot Wheels / Kaido House / Mini GT maker name, year if known, model name, Toy # or KHMG/MGT SKU if read, and STH/RLC/Chase if applicable) and amazonSearchQuery (relevant sealed case, model search, or 1:64 card/box protector).
6. Keep visualCues and verificationChecklist concise (3–4 short bullet strings each).`;

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  if (origin === 'https://diecastpricecheck.com') return true;
  if (origin === 'https://www.diecastpricecheck.com') return true;
  if (/^https:\/\/([a-z0-9-]+\.)?diecastpricecheck\.pages\.dev$/i.test(origin)) {
    return true;
  }
  if (/^http:\/\/localhost(:\d+)?$/i.test(origin)) return true;
  return false;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const allowOrigin =
    origin && isAllowedOrigin(origin) ? origin : 'https://diecastpricecheck.com';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  origin: string | null,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
      ...(extraHeaders || {}),
    },
  });
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function computeSessionSignature(
  secret: string,
  ip: string,
  expSec: number
): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    enc.encode(`${ip}:${expSec}`)
  );
  return bytesToBase64Url(new Uint8Array(sig));
}

function readCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    if (key === name) {
      return part.slice(eq + 1).trim();
    }
  }
  return null;
}

async function signSessionCookie(secret: string, ip: string): Promise<string> {
  const expSec = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const sig = await computeSessionSignature(secret, ip, expSec);
  return `${SESSION_COOKIE_NAME}=${expSec}.${sig}; Path=/api/identify; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
}

async function verifySessionCookie(
  cookieHeader: string | null,
  secret: string,
  ip: string
): Promise<boolean> {
  const raw = readCookie(cookieHeader, SESSION_COOKIE_NAME);
  if (!raw) return false;
  const dot = raw.indexOf('.');
  if (dot <= 0) return false;
  const expStr = raw.slice(0, dot);
  const providedSig = raw.slice(dot + 1);
  if (!/^\d+$/.test(expStr) || !providedSig) return false;
  const expSec = Number.parseInt(expStr, 10);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(expSec) || expSec <= nowSec) return false;
  try {
    const expectedSig = await computeSessionSignature(secret, ip, expSec);
    return constantTimeEqual(providedSig, expectedSig);
  } catch {
    return false;
  }
}

function getQuotaKey(request: Request): Request {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const dayKey = new Date().toISOString().slice(0, 10);
  return new Request(
    `https://rate-limit.diecastpricecheck.internal/v1/${encodeURIComponent(ip)}/${dayKey}`
  );
}

async function checkDailyQuota(
  request: Request,
  limit: number
): Promise<{ allowed: boolean; count: number; remaining: number }> {
  try {
    const cache = (caches as unknown as { default: Cache }).default;
    const existing = await cache.match(getQuotaKey(request));
    const count = existing ? Number.parseInt(await existing.text(), 10) || 0 : 0;
    return {
      allowed: count < limit,
      count,
      remaining: Math.max(0, limit - count),
    };
  } catch {
    return { allowed: true, count: 0, remaining: limit };
  }
}

async function incrementDailyQuota(
  request: Request,
  currentCount: number,
  limit: number
): Promise<number> {
  const nextCount = currentCount + 1;
  try {
    const cache = (caches as unknown as { default: Cache }).default;
    await cache.put(
      getQuotaKey(request),
      new Response(String(nextCount), {
        headers: {
          'Content-Type': 'text/plain',
          'Cache-Control': 'public, max-age=86400',
        },
      })
    );
  } catch {
    // Non-fatal if edge cache is unavailable
  }
  return Math.max(0, limit - nextCount);
}

function scoreModelName(fullName: string): number {
  const lower = fullName.toLowerCase();
  let score = 0;
  const verMatch = lower.match(/gemini-(\d+)(?:\.(\d+))?/);
  if (verMatch) {
    const major = Number.parseInt(verMatch[1], 10);
    const minor = verMatch[2] ? Number.parseInt(verMatch[2], 10) : 0;
    score += major * 100 + minor * 10;
  }
  if (!lower.includes('lite')) score += 5;
  if (!lower.includes('preview')) score += 3;
  if (lower.includes('flash-latest')) score += 50;
  return score;
}

async function fetchGemini(
  env: Env,
  apiKey: string,
  apiPath: string,
  init: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set('x-goog-api-key', apiKey);

  if (env.GEMINI_RELAY) {
    return env.GEMINI_RELAY.fetch(`https://gemini-relay.internal${apiPath}`, {
      ...init,
      headers,
    });
  }

  return fetch(`https://generativelanguage.googleapis.com${apiPath}`, {
    ...init,
    headers,
  });
}

function sanitizeUpstreamError(rawMessage: string, apiKey: string): string {
  let msg = rawMessage.replace(/\s+/g, ' ').trim();
  if (apiKey && msg.includes(apiKey)) {
    msg = msg.split(apiKey).join('[redacted]');
  }
  msg = msg.replace(/AIza[0-9A-Za-z\-_]{20,}/g, '[redacted]');
  return msg.slice(0, 140);
}

async function discoverFlashModel(
  env: Env,
  apiKey: string
): Promise<string | null> {
  try {
    const res = await fetchGemini(env, apiKey, '/v1beta/models', {
      method: 'GET',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { models?: GeminiModelEntry[] };
    const candidates = (data.models || []).filter((m) => {
      const name = m.name || '';
      if (!/^models\/gemini-[^/]*flash/i.test(name)) return false;
      if (/(tts|audio|image|embedding|live|exp|thinking|robotics)/i.test(name)) {
        return false;
      }
      return Array.isArray(m.supportedGenerationMethods)
        ? m.supportedGenerationMethods.includes('generateContent')
        : false;
    });

    if (candidates.length === 0) return null;
    candidates.sort(
      (a, b) => scoreModelName(b.name || '') - scoreModelName(a.name || '')
    );
    const best = candidates[0].name?.replace(/^models\//, '') || null;
    if (best) cachedModel = best;
    return best;
  } catch {
    return null;
  }
}

function resolveInitialModel(configuredModel: string): string {
  if (configuredModel) return configuredModel;
  return cachedModel || DEFAULT_MODEL;
}

async function callGeminiGenerate(
  env: Env,
  apiKey: string,
  model: string,
  mimeType: string,
  rawBase64: string,
  disableThinking: boolean
): Promise<Response> {
  const apiPath = `/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const generationConfig: Record<string, unknown> = {
    temperature: 0.2,
    maxOutputTokens: 2048,
    responseMimeType: 'application/json',
    responseSchema: RESPONSE_SCHEMA,
  };
  if (disableThinking) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  return fetchGemini(env, apiKey, apiPath, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: 'Identify this 1:64 diecast car, blister card, or collector box (Hot Wheels, Kaido House, or Mini GT), inspect for STH/RLC/0/5/Raw Chase indicators, read any Toy # / KHMG / MGT SKU code, estimate North American USD loose & sealed values, and provide verification checks plus eBay/Amazon search queries.',
            },
            {
              inlineData: {
                mimeType,
                data: rawBase64,
              },
            },
          ],
        },
      ],
      generationConfig,
    }),
  });
}

export async function onRequestOptions(
  context: PagesContext
): Promise<Response> {
  const origin = context.request.headers.get('Origin');
  if (!isAllowedOrigin(origin)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: corsHeaders(origin),
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const origin = request.headers.get('Origin');

  if (!isAllowedOrigin(origin)) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403, origin);
  }

  const apiKey = (env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          'Photo scanner is almost ready — GEMINI_API_KEY has not been configured on Cloudflare Pages yet.',
      },
      503,
      origin
    );
  }

  let payload: {
    imageBase64?: unknown;
    mimeType?: unknown;
    turnstileToken?: unknown;
  };
  try {
    payload = (await request.json()) as {
      imageBase64?: unknown;
      mimeType?: unknown;
      turnstileToken?: unknown;
    };
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400, origin);
  }

  // Canonical server-side Cloudflare Turnstile verification with 2-hour signed session cookie
  const turnstileSecret = (env.TURNSTILE_SECRET || '').trim();
  let sessionCookieHeader: Record<string, string> | undefined;
  if (turnstileSecret) {
    const remoteip = request.headers.get('CF-Connecting-IP') || '';
    const hasValidSession = await verifySessionCookie(
      request.headers.get('Cookie'),
      turnstileSecret,
      remoteip
    );

    if (!hasValidSession) {
      const token =
        typeof payload.turnstileToken === 'string'
          ? payload.turnstileToken.trim()
          : '';
      const allowedHosts = new Set(
        (env.TURNSTILE_HOSTNAMES || '')
          .split(',')
          .map((h) => h.trim().toLowerCase())
          .filter(Boolean)
      );

      if (!token || token.length > 2048 || allowedHosts.size === 0) {
        return jsonResponse(
          { error: 'Security verification failed. Please retry the scan.' },
          403,
          origin
        );
      }

      try {
        const formBody = new URLSearchParams({
          secret: turnstileSecret,
          response: token,
        });
        if (remoteip) formBody.set('remoteip', remoteip);

        const verifyRes = await fetch(
          'https://challenges.cloudflare.com/turnstile/v0/siteverify',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            signal: AbortSignal.timeout(10_000),
            body: formBody,
          }
        );

        if (!verifyRes.ok) {
          return jsonResponse(
            { error: 'Security verification unavailable. Please try again.' },
            403,
            origin
          );
        }

        const verify = (await verifyRes.json()) as {
          success?: boolean;
          action?: string;
          hostname?: string;
        };
        const verifiedHost = (verify.hostname || '').toLowerCase();
        const hostAllowed =
          allowedHosts.has(verifiedHost) ||
          (allowedHosts.has('diecastpricecheck.pages.dev') &&
            /^[a-z0-9-]+\.diecastpricecheck\.pages\.dev$/.test(verifiedHost));

        if (
          verify.success !== true ||
          verify.action !== 'photo_scan' ||
          !hostAllowed
        ) {
          return jsonResponse(
            { error: 'Security verification failed. Please retry the scan.' },
            403,
            origin
          );
        }

        const cookieVal = await signSessionCookie(turnstileSecret, remoteip);
        sessionCookieHeader = { 'Set-Cookie': cookieVal };
      } catch {
        return jsonResponse(
          { error: 'Security verification failed. Please retry the scan.' },
          403,
          origin
        );
      }
    }
  }

  const rawBase64 =
    typeof payload.imageBase64 === 'string'
      ? payload.imageBase64.replace(/^data:[^;]+;base64,/, '').trim()
      : '';
  const mimeType =
    typeof payload.mimeType === 'string' ? payload.mimeType.trim() : '';

  if (!rawBase64) {
    return jsonResponse({ error: 'Missing imageBase64 field.' }, 400, origin);
  }
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return jsonResponse(
      { error: 'Unsupported image format. Please upload JPEG, PNG, or WebP.' },
      400,
      origin
    );
  }
  if (rawBase64.length > MAX_BASE64_LENGTH) {
    return jsonResponse(
      { error: 'Image is too large after compression. Please try a closer crop.' },
      413,
      origin
    );
  }

  const dailyLimit = Math.max(
    1,
    Number.parseInt(env.DAILY_SCAN_LIMIT || '15', 10) || 15
  );
  const quota = await checkDailyQuota(request, dailyLimit);
  if (!quota.allowed) {
    return jsonResponse(
      {
        error: `Daily free scan limit (${dailyLimit}/day) reached for this network. Try again tomorrow or search by model/toy number above.`,
        remainingDailyScans: 0,
      },
      429,
      origin
    );
  }

  const configuredModel = (env.GEMINI_MODEL || '').trim();
  let modelUsed = resolveInitialModel(configuredModel);

  try {
    let geminiRes = await callGeminiGenerate(
      env,
      apiKey,
      modelUsed,
      mimeType,
      rawBase64,
      true
    );

    // Retry without thinkingConfig if the model rejects thinkingBudget: 0
    if (geminiRes.status === 400) {
      const firstErr = await geminiRes.clone().text().catch(() => '');
      if (/thinking/i.test(firstErr)) {
        geminiRes = await callGeminiGenerate(
          env,
          apiKey,
          modelUsed,
          mimeType,
          rawBase64,
          false
        );
      }
    }

    // Automatically discover an active Flash vision model if the default/configured model returns 404
    if (geminiRes.status === 404) {
      const discovered = await discoverFlashModel(env, apiKey);
      if (discovered && discovered !== modelUsed) {
        modelUsed = discovered;
        geminiRes = await callGeminiGenerate(
          env,
          apiKey,
          modelUsed,
          mimeType,
          rawBase64,
          true
        );
        if (geminiRes.status === 400) {
          const retryErr = await geminiRes.clone().text().catch(() => '');
          if (/thinking/i.test(retryErr)) {
            geminiRes = await callGeminiGenerate(
              env,
              apiKey,
              modelUsed,
              mimeType,
              rawBase64,
              false
            );
          }
        }
      }
    }

    if (!geminiRes.ok) {
      const errStatus = geminiRes.status;
      if (errStatus === 429) {
        return jsonResponse(
          {
            error:
              'AI vision service is temporarily busy (rate limit). Please wait a moment and try again.',
            stage: 'gemini_rate_limit',
          },
          429,
          origin,
          sessionCookieHeader
        );
      }
      let detail = '';
      try {
        const errJson = (await geminiRes.json()) as {
          error?: { message?: string };
        };
        if (errJson?.error?.message) {
          detail = ` — ${sanitizeUpstreamError(errJson.error.message, apiKey)}`;
        }
      } catch {
        // Ignore non-JSON error body
      }
      // Return HTTP 422 instead of 502 so Cloudflare proxy preserves JSON error body
      return jsonResponse(
        {
          error: `AI vision request failed (upstream ${errStatus}, model ${modelUsed}${detail}).`,
          stage: 'gemini_http_error',
        },
        422,
        origin,
        sessionCookieHeader
      );
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
    };

    const candidate = data.candidates?.[0];
    const textParts = (candidate?.content?.parts || [])
      .filter(
        (part) =>
          !part.thought &&
          typeof part.text === 'string' &&
          part.text.trim().length > 0
      )
      .map((part) => part.text!.trim());

    const rawText = textParts[textParts.length - 1] || '';
    if (!rawText) {
      const reason = candidate?.finishReason || 'empty';
      return jsonResponse(
        {
          error: `Could not read a valid response for this photo (${reason}). Please try a clearer, well-lit angle.`,
          stage: 'gemini_empty_response',
        },
        422,
        origin,
        sessionCookieHeader
      );
    }

    const cleanedJson = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(cleanedJson) as Record<string, unknown>;
    } catch {
      const reason = candidate?.finishReason || 'parse_error';
      return jsonResponse(
        {
          error: `AI returned an unreadable format (${reason}). Please try taking the photo slightly closer.`,
          stage: 'gemini_json_parse',
        },
        422,
        origin,
        sessionCookieHeader
      );
    }

    const remainingDailyScans = await incrementDailyQuota(
      request,
      quota.count,
      dailyLimit
    );

    return jsonResponse(
      {
        result: {
          ...parsed,
          remainingDailyScans,
        },
        modelUsed,
        remainingDailyScans,
      },
      200,
      origin,
      sessionCookieHeader
    );
  } catch (err) {
    const errName = err instanceof Error ? err.name : 'unknown_error';
    return jsonResponse(
      {
        error: `Unable to complete photo analysis right now (${errName}). Please try again.`,
        stage: 'identify_exception',
      },
      422,
      origin
    );
  }
}
