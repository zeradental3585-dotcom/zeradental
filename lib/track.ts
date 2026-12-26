// Thin wrapper around gtag (GA4) and fbq (Meta pixel) so components can report events safely.
// No-ops on the server, before the scripts have loaded, or if they are blocked.
type Params = Record<string, string | number | boolean | undefined>;
type Fn = (...a: unknown[]) => void;

// GA4 event name -> Meta standard event. Only non-personal fields are sent to Meta.
const META_EVENTS: Record<string, string> = {
  generate_lead: 'Lead',
};

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: Fn; fbq?: Fn };
  if (typeof w.gtag === 'function') w.gtag('event', event, params);
  const metaEvent = META_EVENTS[event];
  if (metaEvent && typeof w.fbq === 'function') {
    w.fbq('track', metaEvent, {
      content_name: String(params.lead_source ?? event),
      content_category: String(params.page_path ?? window.location.pathname),
    });
  }
}
