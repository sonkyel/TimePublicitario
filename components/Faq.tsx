import { Plus } from "lucide-react";
import { faq } from "@/lib/content";
import { SectionHeader } from "./Section";

export function Faq() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1340px] px-6 py-20 md:px-10 md:py-28">
        <SectionHeader
          eyebrow="Preguntas frecuentes"
          title="Lo que necesitas saber antes de cotizar"
        />
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <ul className="divide-y divide-line border-y border-line">
              {faq.map((item) => (
                <li key={item.q}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left">
                      <span className="display-light text-lg text-bone md:text-xl">{item.q}</span>
                      <Plus
                        size={20}
                        className="shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                      />
                    </summary>
                    <p className="max-w-3xl pb-6 text-sm font-light leading-relaxed text-muted md:text-base">
                      {item.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
