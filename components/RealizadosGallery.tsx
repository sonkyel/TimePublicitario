"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/lib/galleries";

export function RealizadosGallery({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category));
    return ["Todos", ...Array.from(set).sort()];
  }, [items]);

  const [filter, setFilter] = useState("Todos");
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "Todos" ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  return (
    <>
      {/* Filtros */}
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => { setFilter(c); setActive(null); }}
            className={`kicker rounded-full border px-4 py-2 transition-colors ${
              filter === c
                ? "border-gold bg-gold text-white"
                : "border-line text-bone/70 hover:border-gold/50 hover:text-bone"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {filtered.map((it, i) => (
          <button
            key={it.src}
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-surface"
          >
            <Image
              src={it.src}
              alt={it.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="kicker absolute bottom-3 left-3 right-3 text-left text-[0.6rem] text-gold-light opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {it.title}
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && filtered[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/92 p-4 backdrop-blur-md"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button onClick={close} aria-label="Cerrar" className="btn-outline absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full">
            <X size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Anterior" className="btn-outline absolute left-4 flex h-11 w-11 items-center justify-center rounded-full md:left-8">
            <ChevronLeft size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Siguiente" className="btn-outline absolute right-4 flex h-11 w-11 items-center justify-center rounded-full md:right-8">
            <ChevronRight size={18} />
          </button>
          <figure className="max-h-[85vh] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[active].src} alt={filtered[active].title} className="max-h-[78vh] w-auto rounded-xl border border-line object-contain" />
            <figcaption className="mt-4 text-center">
              <span className="kicker text-gold-light">{filtered[active].category}</span>
              <p className="display-light mt-1 text-xl">{filtered[active].title}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
