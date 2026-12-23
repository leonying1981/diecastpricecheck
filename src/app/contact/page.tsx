import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { SITE_URL, SUPPORT_EMAIL } from '@/lib/cars';
import { CopyEmailButton } from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'Contact Support | DiecastPriceCheck.com',
  description:
    'Contact DiecastPriceCheck.com at support@diecastpricecheck.com for valuation updates, missing Hot Wheels castings, feedback, or partnership inquiries.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: `${SITE_URL}/contact`,
    title: 'Contact DiecastPriceCheck.com',
    description:
      'Get in touch with DiecastPriceCheck.com support at support@diecastpricecheck.com.',
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-900">
          <MessageSquare className="h-3.5 w-3.5" />
          Contact Support
        </span>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Get in Touch With DiecastPriceCheck
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Spotted a price swing, a typo in a toy number, or a missing Super
          Treasure Hunt / RLC / Car Culture Chase casting you want added to our
          index? Email us directly and we&rsquo;ll review it.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Official Support Email
          </p>
          <p className="mt-2 break-all text-2xl font-black text-slate-950 sm:text-3xl">
            {SUPPORT_EMAIL}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=DiecastPriceCheck%20Inquiry`}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              Send Email
            </a>
            <CopyEmailButton email={SUPPORT_EMAIL} />
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <h2 className="text-sm font-extrabold text-slate-900">
              Helpful Details to Include
            </h2>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
              <li>• Casting name, release year, and toy number</li>
              <li>• Series (STH, RLC, or Car Culture Chase)</li>
              <li>• Links to recent completed sales if reporting a price update</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Response Time
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              We typically respond to collector corrections and business
              inquiries within 1–2 business days. Please note we do not buy,
              sell, or appraise individual cars via email.
            </p>
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Review our{' '}
          <Link href="/privacy" className="font-semibold text-sky-700 hover:underline">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link href="/terms" className="font-semibold text-sky-700 hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
