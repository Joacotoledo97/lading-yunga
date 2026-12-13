import { sitio } from "../contenido/sitio.ts";
import { faq } from "../contenido/faq.ts";

// Todo coincide con el texto visible. Sin offers, aggregateRating ni review hasta que existan (precio público y reseñas verificables).
export function grafoJsonLd() {
  const base = sitio.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organizacion`,
        name: sitio.nombre,
        url: `${base}/`,
        logo: `${base}/logo-yunga.png`,
        description: sitio.descripcionCorta,
        areaServed: sitio.provincias.map((p) => ({ "@type": "AdministrativeArea", name: `${p}, Argentina` })),
        ...(sitio.email
          ? { contactPoint: { "@type": "ContactPoint", contactType: "ventas", email: sitio.email, availableLanguage: "es-AR" } }
          : {}),
        sameAs: [...sitio.perfiles],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#sitio`,
        url: `${base}/`,
        name: sitio.nombre,
        inLanguage: "es-AR",
        publisher: { "@id": `${base}/#organizacion` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${base}/#producto`,
        name: sitio.nombre,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android, iOS (aplicación web instalable)",
        description:
          "Software para barrios privados y countries: novedades oficiales, reclamos con seguimiento y expensas explicadas.",
        inLanguage: "es-AR",
        url: `${base}/`,
        audience: { "@type": "BusinessAudience", audienceType: "Administraciones de barrios privados y countries" },
        featureList: [
          "Novedades oficiales con registro de lectura",
          "Reclamos con estado y plazo visibles",
          "Expensas explicadas por rubro y por lote",
          "Padrón de personas y lotes",
          "Varios barrios en un solo panel",
        ],
        provider: { "@id": `${base}/#organizacion` },
      },
      {
        "@type": "FAQPage",
        "@id": `${base}/#preguntas`,
        inLanguage: "es-AR",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
