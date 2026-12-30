import type { Metadata } from 'next';
import Link from 'next/link';
import { PLANS, CARE_PLAN } from '@/lib/pricing';
import { SITE, WA } from '@/lib/site';
import { CARE_PAY_LINK, GST_LABEL, gstTotal, inr, planPayLink } from '@/lib/payments';
import { PayButton, PayOtherButton } from '@/components/PayButton';
import { CheckList } from '@/components/Sections';
import { WhatsAppIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Pay Online',
  description: 'Pay Zera Dental online by Razorpay. For clinics in India that have agreed a written quote.',
  alternates: { canonical: '/pay' },
  robots: { index: false, follow: true },
};

export default function PayPage() {
  return (
    <>
      <section className="wrap pb-8 pt-14 text-center sm:pt-20">
        <span className="eyebrow">For clinics in India</span>
        <h1 className="h1 mt-3">Pay online</h1>
        <p className="lede mx-auto mt-5 max-w-2xl">
          Please pay only after we have agreed your written quote. Choose your plan below and the amount is filled in
          for you.
        </p>
      </section>

      <section className="wrap">
        <div className="mx-auto max-w-3xl rounded-2xl border border-mint-200 bg-mint-50/60 p-6">
          <h2 className="text-[17px] font-bold text-ink">Before you pay</h2>
          <CheckList className="mt-4" items={[
            'Pay only after your written quote is agreed. If you do not have one yet, message us first.',
            `The Razorpay page will show the name ${SITE.legalName}. That is the registered business behind ${SITE.name}.`,
            'Zera Care does not renew automatically. Each payment covers one month.',
            'We never ask for your OTP, UPI PIN or password.',
          ]} />
        </div>
      </section>

      <section className="wrap mt-10" aria-label="Plans">
        <div className="mx-auto max-w-3xl space-y-5">
          {PLANS.map((p) => (
            <div key={p.slug} className="card">
              <h2 className="h3">{p.name}</h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-500">
                <span className="font-semibold text-ink">{p.priceLabel} {GST_LABEL}</span> = {inr(gstTotal(p.price))} in
                total. Half to start, half on handover.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <PayButton link={planPayLink(p.slug, 'advance')} />
                <PayButton link={planPayLink(p.slug, 'balance')} />
              </div>
            </div>
          ))}
          <div className="card">
            <h2 className="h3">{CARE_PLAN.name}</h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-500">
              <span className="font-semibold text-ink">{CARE_PLAN.priceLabel}{CARE_PLAN.period} {GST_LABEL}</span> ={' '}
              {CARE_PAY_LINK.amountLabel} for one month. It does not renew automatically.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <PayButton link={CARE_PAY_LINK} />
            </div>
          </div>
          <div className="card">
            <h2 className="h3">Any other amount</h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-500">
              For add-ons, SEO plans or a custom quote. Enter the total from your quote, including GST.
            </p>
            <PayOtherButton className="mt-5 w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <section className="wrap my-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[15px] leading-relaxed text-ink-500">
            You get a GST invoice. See our{' '}
            <Link href="/refund-policy" className="font-medium text-mint-700 underline underline-offset-2">refund policy</Link>{' '}
            and <Link href="/terms" className="font-medium text-mint-700 underline underline-offset-2">terms</Link>. Clinic
            outside India?{' '}
            <Link href="/pricing#outside-india" className="font-medium text-mint-700 underline underline-offset-2">Order in USD here</Link>.
          </p>
          <a href={WA.general} target="_blank" rel="noopener noreferrer" className="btn-wa mt-6">
            <WhatsAppIcon className="h-4 w-4" /> Ask us on WhatsApp first
          </a>
        </div>
      </section>
    </>
  );
}
