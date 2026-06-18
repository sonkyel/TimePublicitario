import Link from "next/link";

// Logo original de la marca (negro sobre transparente).
// `light`: sobre fondo oscuro → se invierte a blanco.
export function Logo({
  light = false,
  className = "",
  height = 32,
}: {
  light?: boolean;
  className?: string;
  height?: number;
}) {
  return (
    <Link href="/" aria-label="Time Publicitario — inicio" className={`inline-flex items-center ${className}`}>
      <img
        src="/logos/logo-empresa.png"
        alt="Time Publicitario"
        style={{ height }}
        className={`w-auto transition-[filter] duration-300 ${light ? "logo-invert" : ""}`}
      />
    </Link>
  );
}
