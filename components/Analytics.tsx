import Script from 'next/script';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-HXC70K3RGX';

// Meta pixel (dataset) ID from Events Manager. Paste the number between the quotes.
// The pixel stays off until this is a real numeric ID.
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1857384082679854';
const HAS_PIXEL = /^\d{6,20}$/.test(META_PIXEL_ID);

/**
 * Google Analytics 4 (gtag.js) + Meta pixel.
 * Both load with strategy="afterInteractive" so they never block first paint
 * or hurt the mobile PageSpeed score we sell on.
 */
export default function Analytics() {
  if (!GA_ID && !HAS_PIXEL) return null;
  return (
    <>
      {GA_ID && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
      )}
      {HAS_PIXEL && (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
              document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img height="1" width="1" style={{ display: 'none' }} alt=""
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
          </noscript>
        </>
      )}
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${GA_ID ? `gtag('config', '${GA_ID}', { anonymize_ip: true });` : ''}
          // Contact-intent clicks (WhatsApp / phone / email) reported to GA4,
          // and to Meta as a standard Contact event.
          document.addEventListener('click', function (e) {
            var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            var h = a.getAttribute('href') || '';
            var name = /wa\\.me|api\\.whatsapp\\.com|whatsapp:\\/\\//i.test(h) ? 'whatsapp_click'
              : /^tel:/i.test(h) ? 'phone_click'
              : /^mailto:/i.test(h) ? 'email_click' : '';
            if (!name) return;
            gtag('event', name, { link_url: h.split('?')[0], page_path: location.pathname });
            if (typeof window.fbq === 'function') {
              window.fbq('track', 'Contact', { content_name: name, content_category: location.pathname });
            }
          }, true);
        `}
      </Script>
    </>
  );
}
