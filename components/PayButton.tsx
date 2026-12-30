'use client';
import Link from 'next/link';
import { track } from '@/lib/track';
import { PAY_OTHER_URL, type PayLink } from '@/lib/payments';

const LABEL = { advance: 'Pay 50% advance', balance: 'Pay 50% balance', '1 month': 'Pay for 1 month' } as const;

/** Secondary button: opens the Razorpay page in a new tab with the amount and plan filled in. */
export function PayButton({ link, className = '' }: { link: PayLink; className?: string }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${LABEL[link.part]} for ${link.plan}, ${link.amountLabel} including GST (opens Razorpay in a new tab)`}
      onClick={() => track('payment_click', {
        plan_name: link.plan,
        payment_part: link.part,
        amount_inr: link.amount,
        page_path: window.location.pathname,
      })}
      className={`btn-ghost !flex-col !gap-0.5 !px-3 !py-2.5 text-center !text-[14px] leading-tight ${className}`}
    >
      <span>{LABEL[link.part]}</span>
      <span className="whitespace-nowrap text-[12.5px] font-medium text-ink-500">{link.amountLabel} including GST</span>
    </a>
  );
}

export function PayOtherButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={PAY_OTHER_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('payment_click', { plan_name: 'Other amount', page_path: window.location.pathname })}
      className={`btn-ghost ${className}`}
    >
      Pay another amount
    </a>
  );
}

/** Short note shown under every group of plan cards that carries pay buttons. */
export function PayNote({ className = '' }: { className?: string }) {
  const a = 'font-medium text-mint-700 underline underline-offset-2';
  return (
    <p className={`mx-auto max-w-2xl text-center text-[14px] leading-relaxed text-ink-500 ${className}`}>
      Pay online only after we have agreed your written quote. The Razorpay page shows the name Zera Technologies. See{' '}
      <Link href="/pay" className={a}>all payment options</Link> and our{' '}
      <Link href="/refund-policy" className={a}>refund policy</Link>.
    </p>
  );
}
