import Script from "next/script";

/**
 * Cada clique em um elemento com `data-track` envia um evento ao dataLayer:
 *   { event: "whatsapp_click" | "directions_click", button_location: "hero" | ... }
 *
 * Para ativar o Google Tag Manager, defina NEXT_PUBLIC_GTM_ID na Vercel.
 * Sem essa variável nenhum script de terceiros é carregado.
 */
const clickListener = `
window.dataLayer = window.dataLayer || [];
document.addEventListener("click", function (event) {
  var target = event.target instanceof Element ? event.target.closest("[data-track]") : null;
  if (!target) return;
  window.dataLayer.push({
    event: target.getAttribute("data-track") + "_click",
    button_location: target.getAttribute("data-track-location")
  });
}, true);
`;

export function ConversionTracking() {
  const rawId = process.env.NEXT_PUBLIC_GTM_ID;
  const gtmId = rawId && /^GTM-[A-Z0-9]+$/.test(rawId) ? rawId : null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: clickListener }} />
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : null}
    </>
  );
}
