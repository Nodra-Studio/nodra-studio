// Dominio oficial del sitio. Vercel redirige nodrastudio.com -> www.nodrastudio.com,
// así que canonical, sitemap, robots y Open Graph tienen que usar esta misma URL.
export const SITE_URL = "https://www.nodrastudio.com";

export const WHATSAPP_URL = "https://wa.me/message/BHJIHS5E4QXDF1";

export const SOCIAL_PROFILES = [
  "https://www.instagram.com/studio.nodra/",
  "https://www.facebook.com/profile.php?id=61594058189958",
  "https://www.tiktok.com/@studio.nodra",
  "https://www.linkedin.com/company/nodra-studio225",
];

// Datos estructurados (schema.org) para que Google y los buscadores con IA
// entiendan quién es Nodra Studio, qué hace y dónde trabaja.
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Nodra Studio",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/nodra-studio-logo-square.png`,
  image: `${SITE_URL}/brand/nodra-og-isotipo.png`,
  description:
    "Diseñamos y desarrollamos sitios web, tiendas online y sistemas a medida para marcas y empresas.",
  areaServed: [
    { "@type": "City", name: "Buenos Aires" },
    { "@type": "City", name: "Málaga" },
  ],
  knowsAbout: ["Diseño web", "Desarrollo web", "Tiendas online", "Sistemas a medida", "UX/UI", "SEO"],
  sameAs: SOCIAL_PROFILES,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: WHATSAPP_URL,
    availableLanguage: ["es"],
  },
};
