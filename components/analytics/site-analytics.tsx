import { ClickTracker } from "./click-tracker";

/**
 * Optional analytics tags for aaiyeji.in.
 * Both providers are enabled only when their env var is set, so they can be
 * switched off honestly without touching code. The IDs are public client-side
 * values, never secrets.
 *
 * Tags load ONLY on the production deploy (the main branch), so localhost,
 * deploy previews and release-branch deploys never pollute the GA4/Clarity data.
 * DEPLOY_CONTEXT is baked in at build time by next.config.ts from Netlify's CONTEXT
 * ("production" only for the production branch) or Vercel's VERCEL_ENV.
 */
const isProduction = process.env.DEPLOY_CONTEXT === "production";
const gtmId = isProduction ? (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim() : "";
const clarityId = isProduction ? (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "").trim() : "";

const validGtmId = /^GTM-[A-Z0-9]+$/i.test(gtmId) ? gtmId : "";
const validClarityId = /^[A-Z0-9]+$/i.test(clarityId) ? clarityId : "";

const gtmScript = validGtmId
  ? `(function(w,d,s,l,i){w[l]=w[l]||[];w.gtag=w.gtag||function(){w[l].push(arguments);};w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${validGtmId}');`
  : "";

const clarityScript = validClarityId
  ? `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${validClarityId}");`
  : "";

export function SiteAnalytics() {
  return (
    <>
      {validGtmId ? (
        <>
          <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: gtmScript }} />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${validGtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {validClarityId ? (
        <script id="microsoft-clarity" dangerouslySetInnerHTML={{ __html: clarityScript }} />
      ) : null}

      {validGtmId || validClarityId ? <ClickTracker /> : null}
    </>
  );
}
