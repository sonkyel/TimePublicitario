import type { Metadata } from "next";
import { SectionHeader } from "@/components/Section";
import { RealizadosGallery } from "@/components/RealizadosGallery";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { realizadosGallery } from "@/lib/galleries";

export const metadata: Metadata = {
  title: "Realizados",
  description:
    "Proyectos de merchandising corporativo realizados por Time Publicitario para marcas líderes: Intel, HP, AMD, Asus, Nexxt, Samsung, Lenovo, Coca-Cola y más.",
};

export default function RealizadosPage() {
  return (
    <main className="overflow-x-clip pt-32 md:pt-40">
      <section className="mx-auto max-w-[1340px] px-6 md:px-10">
        <SectionHeader
          eyebrow="Proyectos realizados"
          title={<>Trabajo <span className="text-gold-gradient">realizado</span></>}
          intro="Más de 70 proyectos producidos para marcas líderes. Filtra por categoría y haz clic en cualquier pieza para verla en detalle."
        />
      </section>

      <section className="mx-auto mt-12 max-w-[1340px] px-6 md:px-10">
        <RealizadosGallery items={realizadosGallery} />
      </section>

      {/* MARCAS */}
      <section className="mt-24 border-y border-line bg-surface py-16">
        <div className="mx-auto max-w-[1340px] px-6 md:px-10">
          <Reveal>
            <p className="kicker text-center text-gold">Empresas y marcas realizadas</p>
            <h2 className="display mx-auto mt-4 max-w-2xl text-center text-3xl md:text-4xl">
              Marcas que han confiado su imagen a Time
            </h2>
          </Reveal>
        </div>
        <div className="mt-10">
          <BrandMarquee />
        </div>
      </section>

      <CtaBand
        title="Tu marca puede ser el próximo proyecto"
        text="Cuéntanos qué producto tienes en mente y lo hacemos realidad con tu identidad."
      />
    </main>
  );
}
