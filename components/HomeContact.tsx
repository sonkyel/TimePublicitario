import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SectionHeader } from "./Section";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { site } from "@/lib/content";

const quick = [
  { icon: Clock, label: "Horario", value: site.hours },
  { icon: Phone, label: "Teléfono / WhatsApp", value: site.phoneDisplay, href: `tel:${site.phone}` },
  { icon: Mail, label: "Correo", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Oficina", value: site.address },
];

export function HomeContact() {
  return (
    <section id="contacto" className="mx-auto max-w-[1340px] px-6 py-24 md:px-10 md:py-32">
      <SectionHeader
        eyebrow="Contacto"
        title={<>Conversemos sobre <span className="text-gold-gradient">tu marca</span></>}
        intro="Escríbenos y te respondemos por WhatsApp con una propuesta a la medida."
      />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="lg:col-span-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {quick.map((q) => {
              const Icon = q.icon;
              const inner = (
                <div className="card flex h-full items-start gap-3 rounded-xl p-5 transition-colors hover:border-gold/40">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-gold-light">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="kicker text-muted">{q.label}</p>
                    <p className="mt-1 text-sm font-light text-bone">{q.value}</p>
                  </div>
                </div>
              );
              return q.href ? (
                <a key={q.label} href={q.href}>{inner}</a>
              ) : (
                <div key={q.label}>{inner}</div>
              );
            })}
          </div>

          <Reveal>
            <div className="relative mt-4 h-[240px] overflow-hidden rounded-xl border border-line bg-surface">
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
        </div>
      </div>
    </section>
  );
}
