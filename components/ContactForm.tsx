"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/content";

const fields = [
  { name: "nombre", label: "Nombre", type: "text", required: true },
  { name: "empresa", label: "Empresa", type: "text", required: false },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telefono", label: "Teléfono", type: "tel", required: false },
] as const;

export function ContactForm() {
  const [values, setValues] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hola Time Publicitario, quiero cotizar merchandising corporativo.",
      "",
      `Nombre: ${values.nombre ?? ""}`,
      values.empresa ? `Empresa: ${values.empresa}` : "",
      `Email: ${values.email ?? ""}`,
      values.telefono ? `Teléfono: ${values.telefono}` : "",
      "",
      values.mensaje ? `Mensaje: ${values.mensaje}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    "Cotización de merchandising"
  )}`;

  return (
    <form onSubmit={onSubmit} className="card rounded-xl p-7 md:p-9">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="flex flex-col gap-2">
            <span className="kicker text-muted">
              {f.label}{f.required && <span className="text-gold"> *</span>}
            </span>
            <input
              type={f.type}
              required={f.required}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
              className="rounded-lg border border-line bg-bg px-4 py-3 text-sm text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-gold"
              placeholder={f.label}
            />
          </label>
        ))}
      </div>

      <label className="mt-5 flex flex-col gap-2">
        <span className="kicker text-muted">Mensaje</span>
        <textarea
          rows={4}
          value={values.mensaje ?? ""}
          onChange={(e) => set("mensaje", e.target.value)}
          className="resize-none rounded-lg border border-line bg-bg px-4 py-3 text-sm text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-gold"
          placeholder="Cuéntanos qué producto necesitas, cantidad y fecha…"
        />
      </label>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-gold kicker inline-flex items-center gap-2 px-7 py-3.5">
          Enviar por WhatsApp <ArrowRight size={16} />
        </button>
        <a href={mailtoHref} className="kicker link-underline text-bone/80">
          o escríbenos por correo
        </a>
      </div>
    </form>
  );
}
