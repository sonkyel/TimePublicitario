import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { site, nav } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1340px] px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/logos/logo-empresa.png" alt="Time Publicitario" className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-muted">
              {site.tagline}. Constituida en {site.founded}. RUC {site.ruc}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="kicker text-gold">Contacto</p>
            <ul className="mt-5 space-y-3 text-sm font-light text-bone/80">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 text-gold-light" />
                <a href={`tel:${site.phone}`} className="hover:text-bone">{site.phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 text-gold-light" />
                <a href={`mailto:${site.email}`} className="hover:text-bone">{site.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 text-gold-light" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="kicker text-gold">Navegación</p>
            <ul className="mt-5 space-y-2 text-sm font-light">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-bone/80 hover:text-bone">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="kicker text-gold">Síguenos</p>
            <ul className="mt-5 space-y-2 text-sm font-light">
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-bone/80 hover:text-bone">Facebook</a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-bone/80 hover:text-bone">LinkedIn</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-bone/80 hover:text-bone">Correo</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-xs font-light text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.legalName} · Lince, Lima</span>
          <span>{site.hours} · {site.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
