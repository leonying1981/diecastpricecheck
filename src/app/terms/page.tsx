import type { Metadata } from 'next';
import { COMPLIANCE_DISCLAIMER, SITE_URL, SUPPORT_EMAIL } from '@/lib/cars';

export const metadata: Metadata = {
  title: 'Terms of Service | DiecastPriceCheck.com',
  description:
    'Terms of Service, valuation estimate disclaimers, trademark notices, and affiliate link policies for DiecastPriceCheck.com.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    url: `${SITE_URL}/terms`,
    title: 'Terms of Service | DiecastPriceCheck.com',
    description:
      'Terms governing the use of DiecastPriceCheck.com valuation tools and links.',
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Legal &amp; Compliance • Last Updated: December 23, 2026
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Terms of Service
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using DiecastPriceCheck.com (the
              &ldquo;Service&rdquo;), you agree to be bound by these Terms of
              Service. If you do not agree, please discontinue use of the
              Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              2. Informational Price Estimates Only
            </h2>
            <p className="mt-2">
              All market values (Loose, Mint Carded, and Protector Grade),
              30-day trend percentages, and rarity tiers displayed on
              DiecastPriceCheck.com are provided strictly for{' '}
              <strong>informational and educational purposes</strong>. Secondary
              diecast market prices change continuously based on condition,
              card creases, region, shipping, and auction timing. Always verify
              actual transaction comps (such as eBay Sold Listings) before
              making buying, selling, or insurance decisions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              3. Trademark &amp; Non-Affiliation Notice
            </h2>
            <p className="mt-2">{COMPLIANCE_DISCLAIMER}</p>
            <p className="mt-2">
              All vehicle manufacturer names, brand logos, model names, and
              product references (including Hot Wheels, Mattel, Porsche, Nissan,
              Ferrari, Lamborghini, Honda, Toyota, Mazda, Datsun, Ford,
              Chevrolet, Mercedes-Benz, BMW, Audi, Volvo, McLaren, Aston Martin,
              and Pagani) are the property of their respective trademark owners
              and are used here solely for descriptive identification.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              4. Third-Party Links &amp; Transactions
            </h2>
            <p className="mt-2">
              DiecastPriceCheck.com links directly to third-party marketplaces
              such as eBay and Amazon. We do not sell diecast cars directly,
              process payments, guarantee seller authenticity, or mediate
              disputes between buyers and sellers on external platforms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              5. Limitation of Liability
            </h2>
            <p className="mt-2">
              The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis without warranties of any kind.
              DiecastPriceCheck.com shall not be liable for any financial loss,
              overpayment, or data loss arising from reliance on valuation
              estimates or browser localStorage data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-900">
              6. Contact
            </h2>
            <p className="mt-2">
              Questions regarding these Terms may be directed to{' '}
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
