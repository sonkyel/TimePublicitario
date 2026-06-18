import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

// Encabezado de sección reutilizable con eyebrow dorado.
export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex w-full flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start"
      }`}
    >
      <Reveal className="w-full">
        <p className="kicker text-gold">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05} className="w-full">
        <h2 className="display max-w-3xl text-3xl leading-[1.04] sm:text-4xl md:text-5xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1} className="w-full">
          <p
            className={`max-w-xl text-base font-light leading-relaxed text-muted ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
