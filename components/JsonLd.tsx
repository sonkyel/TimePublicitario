import { site } from "@/lib/content";

// Datos estructurados LocalBusiness para Google / Maps.
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.legalName,
    alternateName: site.name,
    description: site.tagline,
    url: "https://www.timepublicitario.com",
    telephone: site.phone,
    email: site.email,
    image: "https://www.timepublicitario.com/img/kit-hpe-hero.jpeg",
    logo: "https://www.timepublicitario.com/logos/logo-empresa.png",
    foundingDate: String(site.founded),
    taxID: site.ruc,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Ignacio Merino 2650, int. A",
      addressLocality: "Lince",
      addressRegion: "Lima",
      addressCountry: "PE",
    },
    areaServed: "PE",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    sameAs: [site.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
