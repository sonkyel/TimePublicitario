import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  title,
  desc,
  index,
}: {
  title: string;
  desc: string;
  index: number;
}) {
  return (
    <div className="card group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-7 transition-colors duration-300 hover:border-gold/40">
      {/* Resplandor sutil al hover */}
      <div className="gold-glow pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between">
        <span className="kicker text-gold/70">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ArrowUpRight
          size={18}
          className="text-muted transition-colors duration-300 group-hover:text-gold-light"
        />
      </div>
      <div className="relative mt-10">
        <h3 className="display-light text-2xl">{title}</h3>
        <p className="mt-3 text-sm font-light leading-relaxed text-muted">{desc}</p>
      </div>
    </div>
  );
}
