import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { process } from "@/lib/content";
import { detallesGallery } from "@/lib/galleries";

export const metadata: Metadata = {
  title: "Detalles",
  description:
    "El proceso de Time Publicitario: de la idea al item corporativo. Materiales de alta calidad y técnicas de marcado que cuidan cada detalle.",
};

const techniques = [
  { name: "Serigrafía", desc: "Color sólido y vibrante sobre textiles y plásticos." },
  { name: "Bordado", desc: "Relieve textil de alta durabilidad para prendas y gorras." },
  { name: "Grabado láser", desc: "Marca permanente y elegante sobre metal y madera." },
  { name: "Tampografía", desc: "Precisión en superficies curvas y piezas pequeñas." },
];


export default function DetallesPage() {
  return (
    <main className="overflow-x-clip pt-32 md:pt-40">
      <section className="mx-auto max-w-[1340px] px-6 md:px-10">
        <SectionHeader
          eyebrow="El oficio"
          title={<>De la idea al <span className="text-gold-gradient">item corporativo</span></>}
          intro="Cada proyecto recorre cinco pasos. El orden importa: así garantizamos que el resultado luzca como tu marca merece."
        />
      </section>

      {/* PROCESO — secuencia real */}
      <section className="mx-auto mt-16 max-w-[1340px] px-6 md:px-10">
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step) => (
            <li key={step.n} className="bg-surface p-7">
              <span className="display text-4xl text-gold/30">{step.n}</span>
              <h3 className="display-light mt-5 text-xl">{step.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* DETALLES EN FOTO — agregados y adicionales reales */}
      <section className="mx-auto mt-24 max-w-[1340px] px-6 md:px-10">
        <SectionHeader
          eyebrow="En la pieza"
          title="Ejemplos de detalles, agregados y adicionales"
          intro="Pequeños acabados que elevan la presentación de cada item corporativo."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {detallesGallery.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 0.07}>
              <figure className="card relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={src}
                  alt={`Detalle ${i + 1} de presentación de un item Time Publicitario`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TÉCNICAS */}
      <section className="mx-auto mt-24 max-w-[1340px] px-6 md:px-10">
        <SectionHeader eyebrow="Técnicas de marcado" title="La técnica correcta para cada superficie" />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {techniques.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 0.07}>
              <div className="card h-full rounded-xl p-6">
                <h3 className="display-light text-xl text-gold-light">{t.name}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted">{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Hablemos de tu próximo detalle"
        text="Te asesoramos en material, técnica y plazo para que el resultado sea impecable."
      />
    </main>
  );
}
