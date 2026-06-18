import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand({
  title = "¿Listo para destacar tu marca?",
  text = "Cuéntanos tu idea y te enviamos una propuesta con opciones, materiales y plazos.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-[1340px] px-6 py-24 md:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-8 py-16 text-center md:px-16 md:py-20">
          <div className="gold-glow pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full" />
          <p className="relative kicker text-gold">Cotiza sin compromiso</p>
          <h2 className="display relative mx-auto mt-5 max-w-2xl text-4xl leading-tight md:text-5xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-base font-light text-muted">
            {text}
          </p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contacto" className="btn-gold kicker inline-flex items-center gap-2 px-7 py-3.5">
              Solicitar cotización <ArrowRight size={16} />
            </Link>
            <Link href="/realizados" className="btn-outline kicker px-7 py-3.5">
              Ver realizados
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
