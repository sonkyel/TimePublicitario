import { brands } from "@/lib/content";
import { logoPath } from "@/lib/images";

// Marquesina de logos de clientes (blancos sobre transparente).
export function BrandMarquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-16 px-8">
      {brands.map((slug) => (
        <img
          key={slug}
          src={logoPath(slug)}
          alt={`${slug} — cliente de Time Publicitario`}
          className="logo-invert h-7 w-auto opacity-70 transition-opacity duration-300 hover:opacity-100 md:h-8"
        />
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden py-2" style={{ ["--marquee-duration" as string]: "48s" }}>
      {/* Difuminado en los bordes */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
