import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SectionHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos para cotizar merchandising corporativo. WhatsApp, correo y oficina en Lince, Lima.",
};

const quick = [
  { icon: Phone, label: "Teléfono / WhatsApp", value: site.phoneDisplay, href: `tel:${site.phone}` },
  { icon: Mail, label: "Correo", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Oficina", value: site.address, href: site.mapsEmbed.replace("&output=embed", "") },
  { icon: Clock, label: "Atención", value: site.hours },
];

export default function ContactoPage() {
  return (
    <main className="overflow-x-clip pt-32 md:pt-40">
      <section className="mx-auto max-w-[1340px] px-6 md:px-10">
        <SectionHeader
          eyebrow="Contacto"
          title={<>Hagamos que tu marca <span className="text-gold-gradient">destaque</span></>}
          intro="Completa el formulario y te respondemos por WhatsApp con una propuesta. También puedes escribirnos directamente."
        />
      </section>

      <section className="mx-auto mt-14 max-w-[1340px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col gap-4">
              {quick.map((q) => {
                const Icon = q.icon;
                const inner = (
                  <div className="card flex items-start gap-4 rounded-xl p-5 transition-colors hover:border-gold/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-gold-light">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="kicker text-muted">{q.label}</p>
                      <p className="mt-1 text-sm font-light text-bone">{q.value}</p>
                    </div>
                  </div>
                );
                return q.href ? (
                  <a key={q.label} href={q.href} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={q.label}>{inner}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MAPA */}
      <section className="mx-auto mt-16 max-w-[1340px] px-6 pb-24 md:px-10">
        <Reveal>
          <div className="relative h-[380px] overflow-hidden rounded-xl border border-line bg-surface">
            <span className="kicker pointer-events-none absolute inset-0 z-0 flex items-center justify-center text-muted">
              Cargando mapa…
            </span>
            <iframe
              title="Ubicación de Time Publicitario en Lince, Lima"
              src={site.mapsEmbed}
              className="relative z-10 h-full w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
