import { testimonials } from "@/lib/content";
import { SectionHeader } from "./Section";
import { Reveal } from "./Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1340px] px-6 py-20 md:px-10 md:py-28">
        <SectionHeader
          eyebrow="Testimonios"
          title="Lo que dicen nuestros clientes"
          intro="Empresas que confiaron en nosotros para representar su marca en cada pieza."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <figure className="card flex h-full flex-col rounded-2xl p-6">
                <blockquote className="relative flex-1 pl-5 before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-bone/30">
                  <p className="text-bone">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-xs font-semibold text-bone">
                    {initials(t.name)}
                  </span>
                  <span className="text-sm font-medium text-bone">{t.name}</span>
                  <span aria-hidden className="size-1 rounded-full bg-bone/30" />
                  <span className="text-sm text-muted">{t.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
