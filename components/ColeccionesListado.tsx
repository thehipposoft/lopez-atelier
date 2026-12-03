"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { COLECCION_CATEGORIAS } from "@/lib/constants";
import type { Coleccion } from "@/types/coleccion";

const ALL = "Todas";
const YEAR_LABEL = "Filtrar por año";
const CATEGORY_LABEL = "Categoría";
const CTA_LABEL = "Ver colección completa";
const EMPTY_MESSAGE = "No hay colecciones para este filtro.";

const CARD_FADE_DURATION_S = 0.6;
const CARD_FADE_DISTANCE_PX = 16;
const CARD_STAGGER_S = 0.08;

type ColeccionesListadoProps = {
  colecciones: Coleccion[];
};

export const ColeccionesListado = ({ colecciones }: ColeccionesListadoProps) => {
  const [year, setYear] = useState<string>(ALL);
  const [categoria, setCategoria] = useState<string>(ALL);
  const gridRef = useRef<HTMLDivElement>(null);

  // Años disponibles según los datos, ascendente
  const years = useMemo(
    () =>
      [...new Set(colecciones.map((coleccion) => coleccion.fecha))]
        .filter(Boolean)
        .sort(),
    [colecciones]
  );

  const filtered = colecciones.filter(
    (coleccion) =>
      (year === ALL || coleccion.fecha === year) &&
      (categoria === ALL || coleccion.categoria === categoria)
  );

  // Entrada suave de las cards al cambiar filtros
  useGSAP(
    () => {
      gsap.from(".coleccion-card", {
        opacity: 0,
        y: CARD_FADE_DISTANCE_PX,
        duration: CARD_FADE_DURATION_S,
        stagger: CARD_STAGGER_S,
        ease: "power2.out",
      });
    },
    { scope: gridRef, dependencies: [year, categoria] }
  );

  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      <div className="flex flex-col gap-6 border-y border-neutral-100 py-6 md:flex-row md:items-center md:justify-between">
        <FilterGroup
          label={YEAR_LABEL}
          options={[ALL, ...years]}
          active={year}
          onChange={setYear}
        />
        <FilterGroup
          label={CATEGORY_LABEL}
          options={[ALL, ...COLECCION_CATEGORIAS]}
          active={categoria}
          onChange={setCategoria}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-neutral-500">
          {EMPTY_MESSAGE}
        </p>
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((coleccion) => (
            <ColeccionCard key={coleccion.id} coleccion={coleccion} />
          ))}
        </div>
      )}
    </div>
  );
};

type FilterGroupProps = {
  label: string;
  options: string[];
  active: string;
  onChange: (value: string) => void;
};

const FilterGroup = ({ label, options, active, onChange }: FilterGroupProps) => (
  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 md:px-2">
    <span className="w-full text-[10px] uppercase tracking-[0.15em] text-neutral-500 sm:w-auto">
      {label}
    </span>
    {options.map((option) => {
      const isActive = option === active;

      return (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={isActive}
          className={`border-b pb-1 text-[11px] transition-colors duration-200 ${
            isActive
              ? "border-neutral-900 font-semibold uppercase tracking-[0.15em] text-neutral-900"
              : "border-transparent text-neutral-600 hover:text-neutral-900"
          }`}
        >
          {option}
        </button>
      );
    })}
  </div>
);

type ColeccionCardProps = {
  coleccion: Coleccion;
};

const ColeccionCard = ({ coleccion }: ColeccionCardProps) => {
  const [cover] = coleccion.galeria;
  const href = `/colecciones/${coleccion.slug}`;

  return (
    <article className="coleccion-card flex flex-col border border-neutral-100 bg-white">
      <Link href={href} className="relative block aspect-3/4 overflow-hidden bg-neutral-100">
        {cover && (
          <Image
            src={cover.url}
            alt={cover.alt || coleccion.titulo}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-6 px-7 pb-6 pt-7">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            {coleccion.categoria && (
              <span className="border border-neutral-200 px-4 py-0.5 text-[10px] text-neutral-700">
                {coleccion.categoria}
              </span>
            )}
            {coleccion.fecha && (
              <span className="ml-auto text-[10px] tracking-[0.1em] text-neutral-500">
                {coleccion.fecha}
              </span>
            )}
          </div>

          <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-900">
            {coleccion.titulo}
          </h2>
        </div>

        {coleccion.descripcion && (
          <p className="line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-neutral-600">
            {coleccion.descripcion}
          </p>
        )}

        <Link
          href={href}
          className="mt-auto self-center text-sm uppercase tracking-[0.2em] text-neutral-900 underline underline-offset-4 transition-opacity duration-200 hover:opacity-70"
        >
          {CTA_LABEL}
        </Link>
      </div>
    </article>
  );
};
