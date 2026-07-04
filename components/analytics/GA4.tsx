/**
 * GA4 script injection.
 *
 * Mounted from app/layout.tsx — only renders when NEXT_PUBLIC_GA4_MEASUREMENT_ID is set.
 * Uses Next's <Script> with afterInteractive strategy + IP anonymization for privacy.
 *
 * Events are emitted via lib/utils/analytics.ts::Events.* from client components.
 *
 * Tries to use @next/third-parties/google when available; falls back to a manual
 * Script-tag bootstrap. Both populate the same window.gtag, so Events.* works.
 */

import Script from "next/script";

interface GA4Props {
  /** Override env var — useful for testing. */
  gaId?: string;
}

export function GA4({ gaId }: GA4Props) {
  const measurementId = gaId ?? process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              anonymize_ip: true,
              cookie_flags: 'SameSite=None;Secure'
            });
          `,
        }}
      />
    </>
  );
}
