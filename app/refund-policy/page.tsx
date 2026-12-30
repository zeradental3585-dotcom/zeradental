import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund and Cancellation Policy',
  description: 'When Zera Dental refunds an advance, how Zera Care cancellation works, and how long approved refunds take.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicy() {
  return (
    <article className="wrap py-14 sm:py-20">
      <div className="mx-auto max-w-3xl prose-z">
        <h1 className="font-display text-4xl tracking-[-.02em]">Refund and Cancellation Policy</h1>
        <p className="text-[14px] text-ink-300">Last updated: 30 December 2026</p>

        <p>
          This policy covers websites and monthly plans bought from {SITE.name}, a trading name of {SITE.legalName}.
        </p>

        <h2>Website packages</h2>
        <ul>
          <li><strong>Before work starts:</strong> we refund your advance in full.</li>
          <li><strong>After work starts, before you approve the design:</strong> we refund your advance minus the work already done and any third-party costs already paid for you, such as a domain.</li>
          <li><strong>After you approve the design:</strong> payments for completed milestones are not refunded.</li>
          <li><strong>If we cannot deliver what was quoted:</strong> we refund the undelivered part.</li>
        </ul>

        <h2>Zera Care</h2>
        <p>
          You can cancel any time. The plan stays active until the end of the month you have paid for, and that month is
          not refunded. Zera Care does not renew automatically, so nothing is charged after you stop paying.
        </p>

        <h2>Duplicate or wrong payments</h2>
        <p>If you pay twice or pay too much by mistake, tell us and we will refund the extra amount in full.</p>

        <h2>How to ask for a refund</h2>
        <p>
          Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or WhatsApp {SITE.phoneDisplay} with your name, invoice
          number and reason. Approved refunds are sent to your original payment method within 7 working days. Your bank
          may take longer to show the money.
        </p>

        <p>
          See also our <Link href="/terms">terms</Link> and <Link href="/pay">payment page</Link>.
        </p>
      </div>
    </article>
  );
}
