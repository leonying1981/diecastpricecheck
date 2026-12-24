import type { Metadata } from 'next';
import { SITE_URL, SUPPORT_EMAIL } from '@/lib/cars';

export const metadata: Metadata = {
  title: 'Privacy Policy & Affiliate Disclosures | DiecastPriceCheck.com',
  description:
    'Read the Privacy Policy, localStorage usage, Google AdSense cookie notice, and Amazon Associates / eBay Partner Network disclosures for DiecastPriceCheck.com.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    url: `${SITE_URL}/privacy`,
    title: 'Privacy Policy | DiecastPriceCheck.com',
    description:
      'How DiecastPriceCheck.com handles privacy, browser localStorage, cookies, and affiliate disclosures.',
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Legal &amp; Compliance • Last Updated: December 23, 2026
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              DiecastPriceCheck.com does <strong>not</strong> require user
              registration, accounts, passwords, or payment information. We do
              not collect or store personal names, physical addresses, or credit
              card numbers on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              2. Local Browser Storage (&ldquo;My Garage&rdquo;)
            </h2>
            <p className="mt-2">
              The My Garage portfolio tracker stores your selected models,
              condition preferences (Carded or Loose), and quantities exclusively
              inside your browser&rsquo;s{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                localStorage
              </code>{' '}
              under the key{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                diecastpricecheck_garage_v1
              </code>
              . This data never leaves your device unless you manually export a
              CSV backup file. You may clear it at any time from the My Garage
              page or through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. Cookies &amp; Third-Party Advertising (Google AdSense)
            </h2>
            <p className="mt-2">
              We may display third-party advertisements served by Google AdSense
              or similar advertising partners. Third-party vendors, including
              Google, use cookies to serve ads based on a user&rsquo;s prior
              visits to this website or other websites. Google&rsquo;s use of
              advertising cookies enables it and its partners to serve ads to
              users based on their visit to DiecastPriceCheck.com and/or other
              sites on the Internet. Users may opt out of personalized
              advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-700 hover:underline"
              >
                Google Ads Settings
              </a>{' '}
              or{' '}
              <a
                href="https://www.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-700 hover:underline"
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              4. Affiliate Marketing Disclosures
            </h2>
            <p className="mt-2">
              DiecastPriceCheck.com participates in the{' '}
              <strong>Amazon Services LLC Associates Program</strong> and the{' '}
              <strong>eBay Partner Network (EPN)</strong>, affiliate advertising
              programs designed to provide a means for sites to earn advertising
              fees by advertising and linking to Amazon.com and eBay.com. When
              you click an outbound link to Amazon or eBay and make a qualifying
              purchase, we may receive a small commission at{' '}
              <strong>no extra cost to you</strong>. Those platforms operate
              under their own respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              5. AI Photo Identification (&ldquo;Photo Scan&rdquo;)
            </h2>
            <p className="mt-2">
              When you voluntarily upload or capture a photo in our AI Photo
              Price Scanner, your image is resized and compressed on your device
              before being transmitted over HTTPS to our serverless proxy and
              analyzed by Google&rsquo;s Gemini Vision API solely to identify
              the diecast casting and suggest relevant market comparisons. We do{' '}
              <strong>not</strong> store, archive, or build datasets from user
              uploaded photos. A temporary, daily IP-based counter is maintained
              at the Cloudflare edge strictly to prevent automated abuse.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              6. Server Logs &amp; Security
            </h2>
            <p className="mt-2">
              Our hosting infrastructure (Cloudflare) may process standard
              non-personally-identifying technical request metadata (such as
              country, browser type, and HTTP status codes) solely to deliver
              fast static pages, mitigate abuse, and maintain site reliability.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              7. Contact Us
            </h2>
            <p className="mt-2">
              If you have any questions regarding this Privacy Policy or data
              practices, please email{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-bold text-sky-700 hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
