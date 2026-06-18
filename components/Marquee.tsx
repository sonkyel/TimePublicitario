import { site } from "@/lib/content";

// Listón cinético con la frase de marca y el símbolo ∞ — divisor de firma.
export function Marquee({ duration = 34 }: { duration?: number }) {
  const item = (
    <span className="flex items-center gap-6 px-6">
      <span className="display-light text-2xl text-bone/90 md:text-3xl">
        {site.phrase}
      </span>
      <span className="text-gold-light text-2xl md:text-3xl" aria-hidden>∞</span>
    </span>
  );

  return (
    <div
      className="relative overflow-hidden border-y border-line bg-surface py-5"
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div className="marquee-track" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="flex shrink-0">{item}</span>
        ))}
      </div>
      <span className="sr-only">{site.phrase}</span>
    </div>
  );
}
