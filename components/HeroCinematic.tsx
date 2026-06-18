import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { stats } from "@/lib/content";
import { products } from "@/lib/images";
import { Reveal, RevealWords } from "./Reveal";

export function HeroCinematic() {
  return (
    <section>
      {/* HERO — imagen a pantalla completa detrás de todo */}
      <div className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-black">
        {/* Fondo con zoom lento */}
        <div className="absolute inset-0 z-0">
          <Image
            src={products.kitHero}
            alt="Kit corporativo elaborado para Hewlett Packard Enterprise"
            fill
            priority
            sizes="100vw"
            className="ken-burns object-cover"
          />
        </div>

        {/* Velo oscuro para legibilidad */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/45 to-black/60" />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />

        {/* Contenido */}
        <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pt-28 pb-24 md:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="kicker text-white/75">Merchandising corporativo · Lima</p>
            </Reveal>
            <h1 className="display mt-6 text-[2.9rem] leading-[0.96] text-white sm:text-6xl lg:text-[5rem]">
              <RevealWords text="Resalta tu marca" />
              <br />
              <span className="text-white/70">
                <RevealWords text="con cada detalle" />
              </span>
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-lg text-base font-light leading-relaxed text-white/85 md:text-lg">
                Elaboramos el item corporativo desde la idea, con materiales nacionales
                e importados de alta calidad. Un solo objetivo: destacar tu marca.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link href="/contacto" className="btn-light kicker inline-flex items-center justify-center gap-2 px-7 py-3.5">
                  Cotizar ahora <ArrowRight size={16} />
                </Link>
                <Link href="/realizados" className="btn-outline-light kicker inline-flex items-center justify-center gap-2 px-7 py-3.5">
                  Ver realizados
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 sm:flex">
          <span className="kicker text-[0.6rem]">Scroll</span>
          <ChevronDown size={18} className="scroll-cue" />
        </div>
      </div>

      {/* Cifras — banda blanca de transición */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10">
          <dl className="grid grid-cols-2 gap-px overflow-hidden bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg px-6 py-8">
                <dt className="display text-3xl text-bone md:text-4xl">{s.value}</dt>
                <dd className="kicker mt-2 text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
