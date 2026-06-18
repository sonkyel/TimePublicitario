import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroCinematic } from "@/components/HeroCinematic";
import { BrandMarquee } from "@/components/BrandMarquee";
import { SectionHeader } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { RealizadosPreview } from "@/components/RealizadosPreview";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { HomeContact } from "@/components/HomeContact";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <HeroCinematic />

      {/* MARCAS */}
      <section className="border-b border-line bg-surface py-14">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10">
          <p className="kicker mb-8 text-center text-muted">Empresas y marcas que confían</p>
          <BrandMarquee />
        </div>
      </section>

      {/* NOSOTROS */}
      <section className="mx-auto max-w-[1340px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="Nosotros · Un solo objetivo"
              title="Destacar tu marca"
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1}>
              <p className="text-lg font-light leading-relaxed text-bone">
                Time Publicitario S.A.C. nació en 2014 con una idea simple: que cada
                obsequio corporativo trabaje para la marca que lo entrega.
              </p>
              <p className="mt-5 text-base font-light leading-relaxed text-muted">
                Elaboramos artículos publicitarios usando materiales e insumos nacionales
                e importados de alta calidad, cuidando el detalle desde el concepto hasta
                la entrega. Marcas líderes en tecnología y consumo confían en nosotros
                para representar su identidad en cada pieza.
              </p>
              <Link href="/detalles" className="kicker link-underline mt-8 inline-flex items-center gap-2 text-bone">
                Cómo trabajamos <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1340px] px-6 py-20 md:px-10 md:py-28">
          <SectionHeader
            eyebrow="Qué hacemos"
            title="Soluciones de principio a fin"
            intro="Del diseño a la producción y la entrega, cubrimos cada etapa para que tu campaña salga impecable."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <ServiceCard title={s.title} desc={s.desc} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RealizadosPreview />

      <Testimonials />

      <Faq />

      <HomeContact />
    </main>
  );
}
