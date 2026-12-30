import { PLANS, CARE_PLAN } from './pricing';

/**
 * Online payment links for clinics in India.
 *
 * These open a hosted Razorpay Payment Page (account: Zera Technologies) that reads
 * the amount and plan name from the link. There are no API keys in this project.
 * Never put a % sign in a plan name: the Razorpay page goes blank.
 */
const PAY_PAGE = 'https://pages.razorpay.com/pl_UIHwiRMf741zCL/view';

/** For any amount that is not one of the fixed links below. */
export const PAY_OTHER_URL = 'https://razorpay.me/@zeratechnologies';

/** Shown next to every rupee price. Published ₹ prices exclude GST. */
export const GST_LABEL = '+ 18% GST';

export type PayPart = 'advance' | 'balance' | '1 month';
export type PayLink = { plan: string; part: PayPart; amount: number; amountLabel: string; url: string };

export const inr = (n: number) =>
  `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Worked out in whole paise (price x 100 x 1.18 = price x 118) so nothing drifts.
const withGstPaise = (price: number) => price * 118;
export const gstTotal = (price: number) => withGstPaise(price) / 100;

function link(plan: string, part: PayPart, paise: number): PayLink {
  const amount = paise / 100;
  const name = encodeURIComponent(`Zera Dental - ${plan} - ${part}`);
  return { plan, part, amount, amountLabel: inr(amount), url: `${PAY_PAGE}?amount=${amount.toFixed(2)}&plan=${name}` };
}

/** 50% advance and 50% balance for a website package. */
export function planPayLink(slug: string, part: 'advance' | 'balance'): PayLink {
  const p = PLANS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown plan: ${slug}`);
  return link(p.name, part, withGstPaise(p.price) / 2);
}

export const CARE_PAY_LINK = link(CARE_PLAN.name, '1 month', withGstPaise(CARE_PLAN.price));

export const GST_FAQ = {
  q: 'Do your prices include GST?',
  a: 'No. Every rupee price on this site excludes GST. 18% GST is added, and you get a GST invoice. For example, Starter Clinic is ₹14,999 + ₹2,699.82 GST = ₹17,698.82 in total. The pay buttons already show the amount including GST.',
};

/** One refund answer, used wherever the question is asked. Keep in step with /refund-policy. */
export const REFUND_FAQ = {
  q: 'Do you offer refunds?',
  a: 'Yes, depending on the stage. Before work starts, your advance is refunded in full. After work starts but before you approve the design, we refund the advance minus the work done and any third-party costs already paid. After design approval, completed milestones are not refunded. If we cannot deliver what was quoted, you get a refund for the undelivered part. Zera Care can be cancelled any time, but the current month is not refunded. Approved refunds are sent within 7 working days.',
};
