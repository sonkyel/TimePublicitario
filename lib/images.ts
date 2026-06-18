// Rutas de medios en /public.
// - /img: fotos reales de productos elaborados para HPE (Hewlett Packard Enterprise).
// - /logos: logos de clientes (versión blanca sobre transparente) tomados del sitio actual.

export const products = {
  kitHero: "/img/kit-hpe-hero.jpeg",
  libreta: "/img/libreta-hpe.jpeg",
  gorraLentes: "/img/gorra-lentes-hpe.jpeg",
  tomatodo: "/img/tomatodo-hpe.jpeg",
  multiherramienta: "/img/multiherramienta-hpe.jpeg",
};

export const logoPath = (slug: string) => `/logos/${slug}.png`;
