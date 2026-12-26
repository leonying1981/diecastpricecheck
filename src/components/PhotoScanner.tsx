'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ExternalLink,
  Flame,
  ImagePlus,
  Loader2,
  Package,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { CarModel } from '@/types/car';
import type { IdentifyApiResponse, IdentifyResult } from '@/types/identify';
import { compressImageToBase64 } from '@/lib/imageCompress';
import { matchIdentifiedCar } from '@/lib/identifyMatcher';
import { formatUSD, getProtectorGradePrice } from '@/lib/cars';
import {
  buildAmazonSearchUrl,
  buildEbayActiveUrl,
  buildEbaySoldUrl,
  buildProtectorAmazonUrl,
} from '@/lib/affiliate';
import { CarVisualBadge } from './CarVisualBadge';
import { AddToGarageButton } from './AddToGarageButton';

interface PhotoScannerProps {
  catalog: CarModel[];
  compact?: boolean;
}

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove?: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = (
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
).trim();

const DEFAULT_STH_CHECKS = [
  'Check for soft rubber Real Riders tires instead of hard plastic wheels',
  'Look closely for a tiny "TH" logo printed on the body paint',
  'Check the card backing directly behind the car for the gold circle flame',
];

export function PhotoScanner({ catalog, compact = false }: PhotoScannerProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'compressing' | 'analyzing' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<IdentifyResult | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [remainingScans, setRemainingScans] = useState<number | null>(null);
  const turnstileTokenRef = useRef<string>('');
  const hasSessionRef = useRef<boolean>(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);

  const renderTurnstile = useCallback(() => {
    if (
      !TURNSTILE_SITE_KEY ||
      !turnstileContainerRef.current ||
      widgetIdRef.current !== null ||
      typeof window === 'undefined' ||
      !window.turnstile
    ) {
      return;
    }
    widgetIdRef.current = window.turnstile.render(
      turnstileContainerRef.current,
      {
        sitekey: TURNSTILE_SITE_KEY,
        action: 'photo_scan',
        theme: 'light',
        callback: (token: string) => {
          turnstileTokenRef.current = token;
        },
        'expired-callback': () => {
          turnstileTokenRef.current = '';
        },
        'error-callback': () => {
          turnstileTokenRef.current = '';
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    renderTurnstile();
    return () => {
      if (widgetIdRef.current !== null && window.turnstile?.remove) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore unmount cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [renderTurnstile]);

  const matchInfo = useMemo(() => {
    if (!result || !result.isDiecast) return null;
    return matchIdentifiedCar(result, catalog);
  }, [result, catalog]);

  const checklistItems = useMemo(() => {
    if (!result) return [];
    const base = result.verificationChecklist?.filter(Boolean) ?? [];
    if (base.length > 0) return base;
    return result.isPossibleSTH ? DEFAULT_STH_CHECKS : [];
  }, [result]);

  function resetScanner() {
    setStatus('idle');
    setErrorMsg(null);
    setResult(null);
    setPreviewUrl(null);
    setCheckedItems({});
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    if (uploadInputRef.current) uploadInputRef.current.value = '';
  }

  async function processFile(file: File | undefined | null) {
    if (!file) return;
    if (file.type && !file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPEG, PNG, or WebP).');
      setStatus('error');
      return;
    }

    setErrorMsg(null);
    setResult(null);
    setCheckedItems({});
    setStatus('compressing');

    try {
      const compressed = await compressImageToBase64(file, 800, 0.76);
      setPreviewUrl(compressed.previewDataUrl);
      setStatus('analyzing');

      // Wait silently for invisible Turnstile token if no 2-hour session yet
      if (TURNSTILE_SITE_KEY && !hasSessionRef.current && !turnstileTokenRef.current) {
        const deadline = Date.now() + 3500;
        while (!turnstileTokenRef.current && Date.now() < deadline) {
          await new Promise((r) => setTimeout(r, 150));
        }
      }

      const tokenToSend = turnstileTokenRef.current;
      const res = await fetch('/api/identify', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: compressed.imageBase64,
          mimeType: compressed.mimeType,
          ...(TURNSTILE_SITE_KEY && tokenToSend
            ? { turnstileToken: tokenToSend }
            : {}),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as IdentifyApiResponse;
      if (typeof data.remainingDailyScans === 'number') {
        setRemainingScans(data.remainingDailyScans);
      }

      if (res.ok) {
        hasSessionRef.current = true;
      }

      if (!res.ok || !data.result) {
        if (res.status === 403) {
          hasSessionRef.current = false;
        }
        throw new Error(
          data.error ||
            `Unable to identify this photo right now (HTTP ${res.status}). Please try a clearer shot.`
        );
      }

      if (typeof data.result.remainingDailyScans === 'number') {
        setRemainingScans(data.result.remainingDailyScans);
      }

      setResult(data.result);
      setStatus('done');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Something went wrong while analyzing the photo.'
      );
      setStatus('error');
    } finally {
      if (!hasSessionRef.current && widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.reset(widgetIdRef.current);
        } catch {
          // Ignore reset errors
        }
        turnstileTokenRef.current = '';
      }
    }
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void processFile(file);
  }

  const confidenceStyle =
    result?.confidence === 'high'
      ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
      : result?.confidence === 'medium'
        ? 'bg-amber-100 text-amber-900 border-amber-200'
        : 'bg-slate-200 text-slate-800 border-slate-300';

  const exactMatch = matchInfo?.exactMatch ?? null;
  const isBoxedResult =
    exactMatch?.series === 'Kaido House' ||
    exactMatch?.series === 'Mini GT' ||
    result?.series === 'Kaido House' ||
    result?.series === 'Mini GT';
  const fallbackMaker =
    result?.series === 'Kaido House'
      ? 'Kaido House'
      : result?.series === 'Mini GT'
        ? 'Mini GT'
        : 'Hot Wheels';
  const ebayQuery = exactMatch
    ? exactMatch.ebaySearchQuery
    : result?.ebaySearchQuery ||
      `${result?.year ?? ''} ${fallbackMaker} ${result?.modelName ?? ''}`.trim();
  const amazonQuery = exactMatch
    ? exactMatch.amazonSearchQuery
    : result?.amazonSearchQuery ||
      `${fallbackMaker} ${result?.modelName ?? '1:64 diecast'} protector`;

  return (
    <div className={compact ? 'space-y-4' : 'space-y-6'}>
      {TURNSTILE_SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      ) : null}

      {/* Hidden inputs for camera & gallery */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => void processFile(e.target.files?.[0])}
      />
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => void processFile(e.target.files?.[0])}
      />

      {/* Upload / Idle State (kept mounted with CSS so Turnstile widget resets cleanly) */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`${status === 'idle' ? 'block' : 'hidden'} rounded-2xl border-2 border-dashed p-6 text-center transition-all sm:p-8 ${
          isDragging
            ? 'border-amber-400 bg-amber-50'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400'
        }`}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-amber-400 shadow-md">
          <Camera className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-black text-slate-950 sm:text-xl">
          Snap a Hot Wheels Card, Mini GT / Kaido House Box, or Loose Car
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
          <strong>Tip:</strong> Frame the front of the blister/box or SKU code
          (e.g.{' '}
          <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px]">
            HKL09
          </code>
          ,{' '}
          <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px]">
            KHMG089
          </code>
          , or{' '}
          <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px]">
            MGT00872
          </code>
          ) for instant catalog matching.
        </p>

        <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 shadow-sm transition-colors hover:bg-amber-300"
          >
            <Camera className="h-4 w-4" />
            Take Photo (Camera)
          </button>
          <button
            type="button"
            onClick={() => uploadInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-slate-800"
          >
            <Upload className="h-4 w-4" />
            Upload Image
          </button>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div
            ref={turnstileContainerRef}
            className="sr-only"
            aria-hidden="true"
          />
        ) : null}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          Compressed on your device, analyzed in memory, never stored.
          {remainingScans !== null ? ` • ${remainingScans} scans left today` : ''}
        </p>
      </div>

      {/* Loading State */}
      {status === 'compressing' || status === 'analyzing' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          {previewUrl ? (
            <div className="mx-auto mb-5 h-44 w-44 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Uploaded diecast preview"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <ImagePlus className="h-7 w-7" />
            </div>
          )}
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-bold text-amber-300">
            <Loader2 className="h-4 w-4 animate-spin" />
            {status === 'compressing'
              ? 'Compressing photo for fast upload...'
              : 'Analyzing paint finish, wheels & Toy # with Gemini Vision...'}
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Usually takes 2–4 seconds on mobile data.
          </p>
        </div>
      ) : null}

      {/* Error State */}
      {status === 'error' ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <AlertTriangle className="mx-auto h-8 w-8 text-rose-600" />
          <h3 className="mt-2 text-base font-extrabold text-rose-950">
            Scan Couldn&rsquo;t Be Completed
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-rose-800 sm:text-sm">
            {errorMsg}
          </p>
          <button
            type="button"
            onClick={resetScanner}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try Another Photo
          </button>
        </div>
      ) : null}

      {/* Done State */}
      {status === 'done' && result ? (
        <div className="space-y-4">
          {!result.isDiecast ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
              <AlertTriangle className="mx-auto h-8 w-8 text-amber-600" />
              <h3 className="mt-2 text-base font-extrabold text-amber-950">
                No Diecast Car Detected
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-amber-900">
                {result.summary ||
                  'Please upload a clear photo of a 1:64 diecast car or Hot Wheels blister card.'}
              </p>
              <button
                type="button"
                onClick={resetScanner}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Camera className="h-3.5 w-3.5" />
                Scan Another Photo
              </button>
            </div>
          ) : (
            <>
              {/* Top Identification Header */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:p-5">
                  {previewUrl ? (
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewUrl}
                        alt={result.modelName}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                        {result.series}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${confidenceStyle}`}
                      >
                        {result.confidence} confidence
                      </span>
                      {result.conditionGuess !== 'unknown' ? (
                        <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-900">
                          {result.conditionGuess}
                        </span>
                      ) : null}
                      {result.toyNumber ? (
                        <span className="font-mono rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                          #{result.toyNumber}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 text-lg font-black leading-tight text-slate-950 sm:text-xl">
                      {result.year ? `${result.year} ` : ''}
                      {result.modelName}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      {result.brand} • {result.color}
                      {result.subSeries ? ` • ${result.subSeries}` : ''}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {result.summary}
                    </p>
                  </div>
                </div>

                {/* STH / Chase Alert Banner */}
                {result.isPossibleSTH || result.isPossibleChase ? (
                  <div className="flex items-start gap-2.5 border-t border-amber-200 bg-amber-50 px-4 py-3 sm:px-5">
                    <Flame className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <div className="text-xs leading-relaxed text-amber-950">
                      <strong>
                        {result.isPossibleSTH
                          ? 'Possible Super Treasure Hunt (STH) Detected!'
                          : result.series === 'Kaido House'
                            ? 'Possible Kaido House Raw ZAMAC Chase Detected!'
                            : result.series === 'Mini GT'
                              ? 'Possible Mini GT MiJo Raw Metal Chase Detected!'
                              : 'Possible 0/5 Car Culture Chase Detected!'}
                      </strong>{' '}
                      {isBoxedResult
                        ? 'Lighting can make silver paint look like bare metal. Always verify raw ZAMAC finish and box SKU with the checklist below.'
                        : 'Store lighting can mimic Spectraflame paint. Always verify with the physical checklist below before buying.'}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Track A: Matched in Our Index */}
              {exactMatch ? (
                <div className="overflow-hidden rounded-2xl border-2 border-emerald-500/40 bg-white shadow-sm">
                  <div className="flex items-center justify-between bg-emerald-600 px-4 py-2 text-xs font-black uppercase tracking-wider text-white">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Matched in DiecastPriceCheck Index
                    </span>
                    <span className="font-mono">#{exactMatch.toyNumber}</span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <CarVisualBadge car={exactMatch} size="compact" />

                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-500">
                          Loose
                        </p>
                        <p className="tabular-nums mt-0.5 text-lg font-black text-slate-700 sm:text-xl">
                          {formatUSD(exactMatch.estimatedLoosePrice)}
                        </p>
                      </div>
                      <div className="border-x border-slate-200">
                        <p className="text-[10px] font-bold uppercase text-amber-700">
                          {isBoxedResult ? 'Sealed Box' : 'Carded'}
                        </p>
                        <p className="tabular-nums mt-0.5 text-lg font-black text-slate-950 sm:text-xl">
                          {formatUSD(exactMatch.estimatedCardedPrice)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-emerald-700">
                          {isBoxedResult ? 'Mint Box' : 'Protector'}
                        </p>
                        <p className="tabular-nums mt-0.5 text-lg font-black text-emerald-700 sm:text-xl">
                          {formatUSD(getProtectorGradePrice(exactMatch))}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <AddToGarageButton
                        carId={exactMatch.id}
                        condition={
                          result.conditionGuess === 'loose' ? 'loose' : 'carded'
                        }
                        size="md"
                        className="flex-1"
                      />
                      <Link
                        href={`/cars/${exactMatch.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50"
                      >
                        Full Valuation
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                /* Track B: Universal 1:64 Out-of-Catalog AI Estimate */
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-black text-slate-950">
                      AI Market Valuation Estimate (USD)
                    </h4>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                      Universal 1:64 Mode
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    This casting isn&rsquo;t in our curated {catalog.length}-car
                    grail index yet. Verify live values with eBay Sold Comps
                    below.
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Est. Loose
                      </p>
                      <p className="tabular-nums mt-0.5 text-xl font-black text-slate-700">
                        {typeof result.estimatedLooseUsd === 'number'
                          ? formatUSD(result.estimatedLooseUsd)
                          : '—'}
                      </p>
                    </div>
                    <div className="border-l border-slate-200">
                      <p className="text-[10px] font-bold uppercase text-amber-700">
                        {isBoxedResult ? 'Est. Sealed Box' : 'Est. Carded'}
                      </p>
                      <p className="tabular-nums mt-0.5 text-xl font-black text-slate-950">
                        {typeof result.estimatedCardedUsd === 'number'
                          ? formatUSD(result.estimatedCardedUsd)
                          : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Direct eBay / Amazon Comparison CTAs */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                <a
                  href={buildEbayActiveUrl(
                    ebayQuery,
                    `scan_${result.toyNumber || 'active'}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0064d2] px-4 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-[#0053ad]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Compare Active on eBay
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={buildEbaySoldUrl(
                    ebayQuery,
                    `scan_sold_${result.toyNumber || 'item'}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-extrabold text-blue-900 hover:bg-blue-100"
                >
                  Check eBay Sold Prices
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={buildAmazonSearchUrl(amazonQuery)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#ff9900] px-4 py-3 text-xs font-extrabold text-slate-950 hover:bg-[#e68a00]"
                >
                  <Package className="h-4 w-4" />
                  {isBoxedResult
                    ? `Shop ${fallbackMaker} on Amazon`
                    : 'Shop Cases & Sets on Amazon'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={buildProtectorAmazonUrl(
                    exactMatch?.series === 'Kaido House' ||
                      result.series === 'Kaido House'
                      ? 'Kaido House'
                      : exactMatch?.series === 'Mini GT' ||
                          result.series === 'Mini GT'
                        ? 'Mini GT'
                        : exactMatch?.series === 'STH' ||
                            result.series === 'STH' ||
                            result.series === 'Mainline'
                          ? 'STH'
                          : 'Car Culture'
                  )}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {isBoxedResult
                    ? '1:64 Box Protectors'
                    : 'UV Clamshell Protectors'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Interactive Collector Self-Check Checklist */}
              {checklistItems.length > 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Aisle Self-Check Checklist (Tap to Verify)
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {checklistItems.map((item, idx) => (
                      <li key={idx}>
                        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50">
                          <input
                            type="checkbox"
                            checked={Boolean(checkedItems[idx])}
                            onChange={(e) =>
                              setCheckedItems((prev) => ({
                                ...prev,
                                [idx]: e.target.checked,
                              }))
                            }
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <span
                            className={
                              checkedItems[idx]
                                ? 'font-medium text-emerald-800 line-through'
                                : ''
                            }
                          >
                            {item}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Observed Visual Cues */}
              {result.visualCues?.length ? (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Observed Visual Cues
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600">
                    {result.visualCues.map((cue, idx) => (
                      <li key={idx}>• {cue}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Closest Index Matches */}
              {matchInfo?.relatedMatches.length ? (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Related Models in Our Index
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {matchInfo.relatedMatches.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/cars/${rel.slug}`}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-left transition-colors hover:border-slate-300 hover:bg-slate-100"
                      >
                        <p className="truncate text-xs font-extrabold text-slate-900">
                          {rel.year} {rel.modelName}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {rel.series} • {formatUSD(rel.estimatedCardedPrice)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Reset & Privacy Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={resetScanner}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Scan Another Car
                </button>
                <p className="text-[11px] text-slate-500">
                  {remainingScans !== null
                    ? `${remainingScans} free scans remaining today • `
                    : ''}
                  Images are never stored.
                </p>
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
