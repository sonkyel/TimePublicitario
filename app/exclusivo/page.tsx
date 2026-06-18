import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/Section";
import { Marquee } from "@/components/Marquee";
import { CtaBand } from "@/components/CtaBand";
import { exclusivo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Exclusivo",
  description:
    "Línea premium de Time Publicitario: kits ejecutivos y obsequios corporativos de alta gama, personalizados pieza por pieza.",
};

const portalicorColors = [
  { name: "Guinda", img: "/exclusivo/colorGuinda-dcwb8Qdu.webp" },
  { name: "Verde Oliva", img: "/exclusivo/colorVerdeOliva-D6HUHMzZ.webp" },
];

export default function ExclusivoPage() {
  return (
    <main className="overflow-x-clip pt-32 md:pt-40">
      <section className="mx-auto max-w-[1340px] px-6 md:px-10">
        <SectionHeader
          eyebrow="Creamos nuestros propios diseños"
          title={<>Detalles que se <span className="text-gold-gradient">recuerdan</span></>}
          intro="Cuando el obsequio representa a la dirección o a un cliente clave, cada material y acabado comunica nivel. Esta es nuestra línea de alta gama."
        />
      </section>

      {/* PRODUCTO EXCLUSIVO — Portalicor (diseño propio) */}
      <section className="mx-auto mt-14 max-w-[1340px] px-6 md:px-10">
        <div className="card overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-px bg-line">
              <div className="relative aspect-[3/4] w-full bg-surface">
                <Image src="/exclusivo/vino_portada-C3nxfFh9.webp" alt="Portalicor — vista de portada" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] w-full bg-surface">
                <Image src="/exclusivo/vino_frente-C9k-5cWH.webp" alt="Portalicor — vista frontal" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
            </div>
            <div className="p-8 md:p-10">
              <span className="kicker text-gold">Producto exclusivo · Armado a mano 90%</span>
              <h3 className="display mt-3 text-3xl md:text-4xl">Portalicor</h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-muted">
                Estuche para licor en cuero, armado a mano y personalizable con la marca del cliente.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <p className="kicker text-bone/60">Materiales</p>
                  <ul className="mt-2 space-y-1 text-sm font-light text-bone/85">
                    <li>Bio cuero</li><li>Cuero natural</li><li>Sintético</li>
                  </ul>
                </div>
                <div>
                  <p className="kicker text-bone/60">Serigrafía</p>
                  <ul className="mt-2 space-y-1 text-sm font-light text-bone/85">
                    <li>Repujado</li><li>UV</li>
                  </ul>
                </div>
                <div>
                  <p className="kicker text-bone/60">Medidas</p>
                  <ul className="mt-2 space-y-1 text-sm font-light text-bone/85">
                    <li>Alto 39 cm</li><li>Ancho 11 cm</li><li>Base 9 cm</li>
                  </ul>
                </div>
              </div>

              <div className="mt-7">
                <p className="kicker text-bone/60">Colores</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {portalicorColors.map((c) => (
                    <span key={c.name} className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3">
                      <img src={c.img} alt={c.name} className="h-7 w-7 rounded-full object-cover" />
                      <span className="text-xs font-light text-bone/85">{c.name}</span>
                    </span>
                  ))}
                  {["Borgoña", "Azul", "Azul Marino", "Negro"].map((n) => (
                    <span key={n} className="flex items-center rounded-full border border-line px-3 py-1.5 text-xs font-light text-bone/70">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1340px] px-6 md:px-10">
        <p className="kicker mb-8 text-gold">Kits & sets ejecutivos</p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {exclusivo.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 0.07}
              className={item.span ? "md:col-span-2 lg:row-span-2" : ""}
            >
              <article className="card group relative h-full overflow-hidden rounded-xl">
                <div className={`relative overflow-hidden ${item.span ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="kicker text-gold-light">{item.line}</span>
                  <h3 className="display-light mt-2 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-24">
        <Marquee duration={40} />
      </div>

      <CtaBand
        title="Diseñemos tu kit exclusivo"
        text="Armamos sets ejecutivos a medida, con empaque y marcado premium para tu próxima campaña."
      />
    </main>
  );
}
