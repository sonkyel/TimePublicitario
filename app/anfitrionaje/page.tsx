import type { Metadata } from "next";
import { SectionHeader } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { anfitrionaje } from "@/lib/content";

export const metadata: Metadata = {
  title: "Anfitrionaje",
  description:
    "Anfitrionas y promotoras de Time Publicitario para eventos corporativos, activaciones y ferias en Lima y a nivel nacional.",
};

export default function AnfitrionajePage() {
  return (
    <main className="overflow-x-clip pt-32 md:pt-40">
      <section className="mx-auto max-w-[1340px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Anfitrionaje · Eventos"
              title={<>Tu marca, <span className="text-gold-gradient">bien representada</span></>}
              intro={anfitrionaje.intro}
            />
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="card relative overflow-hidden rounded-2xl p-10">
                <div className="gold-glow pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full" />
                <p className="display text-6xl text-gold-light">∞</p>
                <p className="mt-6 text-lg font-light leading-relaxed text-bone/85">
                  Presencia impecable, trato profesional y una imagen alineada a tu
                  identidad — en cada evento.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BANNER REAL — eventos corporativos */}
      <section className="mx-auto mt-16 max-w-[1340px] px-6 md:px-10">
        <Reveal>
          <figure className="overflow-hidden rounded-2xl border border-line">
            <img
              src="/anfitrionaje/banner_eventos-B8dMZ2y9.webp"
              alt="Eventos corporativos, anfitrionas, promotoras y uniformes — Time Publicitario"
              className="w-full object-cover"
            />
          </figure>
        </Reveal>
      </section>

      <section className="mx-auto mt-20 max-w-[1340px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {anfitrionaje.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.07}>
              <div className="card h-full rounded-xl p-7">
                <span className="kicker text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-light mt-8 text-xl">{f.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Coordinemos tu próximo evento"
        text="Cuéntanos la fecha, el lugar y el tipo de activación; armamos el equipo a tu medida."
      />
    </main>
  );
}
