import logo from "@/assets/brand/logo.png";
import { site } from "@/config/site";

/** Schema.org com apenas fatos que também estão visíveis na página. */
export function getStructuredData() {
  const absolute = (path: string) => new URL(path, site.url).toString();
  const businessId = `${site.url}/#empresa`;
  const websiteId = `${site.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: site.name,
        description: site.description,
        slogan: site.slogan,
        url: `${site.url}/`,
        telephone: site.phone.e164,
        logo: absolute(logo.src),
        image: [absolute("/videos/institucional.jpg"), absolute("/opengraph-image.jpg")],
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.street}, ${site.address.district}`,
          addressLocality: site.address.city,
          addressRegion: site.address.state,
          addressCountry: "BR",
        },
        areaServed: { "@type": "Place", name: "Região Nordeste do Brasil" },
        hasMap: site.maps.search,
        sameAs: [site.social.instagram, site.social.facebook],
        knowsAbout: "Capas Confort para bancos de motocicletas",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: "pt-BR",
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#pagina`,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
      },
    ],
  };
}
