import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { realizadosGallery } from "@/lib/galleries";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./Section";

// Selección variada del catálogo real para la vista previa de la home.
const preview = realizadosGallery.filter((_, i) => i % 9 === 0).slice(0, 8);

export function RealizadosPreview() {
  return (
    <section className="mx-auto max-w-[1340px] px-6 py-20 md:px-10 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader eyebrow="Realizados" title="Trabajo que habla por sí solo" />
        <Reveal>
          <Link href="/realizados" className="kicker link-underline inline-flex items-center gap-2 text-bone">
            Ver todo <ArrowRight size={15} />
          </Link>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
        {preview.map((it, i) => (
          <Reveal key={it.src} delay={(i % 4) * 0.06}>
            <Link
              href="/realizados"
              className="group relative block aspect-square overflow-hidden rounded-xl border border-line bg-surface"
            >
              <Image
                src={it.src}
                alt={it.title}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
