import Image from "next/image";
import type { ReactNode } from "react";
import { RevealItems } from "@/components/RevealItems";
import { PRENSA_IMAGE_HEIGHT, PRENSA_IMAGE_WIDTH } from "@/lib/prensa";
import type { NotaPrensa } from "@/types/prensa";

type PrensaGridProps = {
  notas: NotaPrensa[];
  // Contenido extra bajo la grilla (ej. paginación)
  children?: ReactNode;
  className?: string;
};

// Masonry de 2 columnas desfasadas con entrada animada. Usado en /prensa y home
export const PrensaGrid = ({ notas, children, className = "" }: PrensaGridProps) => {
  // Pares a la izquierda, impares a la derecha
  const leftColumn = notas.filter((_, index) => index % 2 === 0);
  const rightColumn = notas.filter((_, index) => index % 2 === 1);

  return (
    <RevealItems className={`mx-auto flex w-full flex-col gap-12 ${className}`}>
      {/* Mobile: orden natural */}
      <div className="flex flex-col md:hidden">
        {notas.map((nota) => (
          <NotaCard key={nota.id} nota={nota} />
        ))}
      </div>

      {/* Desktop: columnas desfasadas */}
      <div className="hidden md:grid md:grid-cols-2 md:items-start">
        <div className="flex flex-col">
          {leftColumn.map((nota) => (
            <NotaCard key={nota.id} nota={nota} />
          ))}
        </div>
        <div className="flex flex-col md:pt-10">
          {rightColumn.map((nota) => (
            <NotaCard key={nota.id} nota={nota} />
          ))}
        </div>
      </div>

      {children}
    </RevealItems>
  );
};

type NotaCardProps = {
  nota: NotaPrensa;
};

const NotaCard = ({ nota }: NotaCardProps) => (
  <article
    data-reveal
    className="group relative border-b border-neutral-100 bg-white transition-shadow duration-500 hover:z-10 hover:shadow-xl hover:shadow-black/5"
  >
    <a
      href={nota.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col"
    >
      <div className="overflow-hidden">
        <Image
          src={nota.imagen}
          alt={nota.titulo}
          width={PRENSA_IMAGE_WIDTH}
          height={PRENSA_IMAGE_HEIGHT}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col gap-4 px-7 pb-8 pt-9">
        <h2 className="line-clamp-3 text-sm font-semibold leading-snug text-neutral-900 underline decoration-transparent underline-offset-2 transition-[text-decoration-color] duration-300 group-hover:decoration-neutral-900">
          {nota.titulo}
        </h2>

        <p className="line-clamp-2 text-xs leading-relaxed text-neutral-500">
          {nota.descripcion}
        </p>

        <div className="flex items-center justify-between pt-5 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
          <span>{nota.medio}</span>
          <time>{nota.fecha}</time>
        </div>
      </div>
    </a>
  </article>
);
