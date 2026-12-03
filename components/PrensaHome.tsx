import Link from "next/link";
import { PrensaGrid } from "@/components/PrensaGrid";
import { NOTAS_PRENSA, PRENSA_NOTAS_HOME } from "@/lib/prensa";

const EYEBROW = "Artículos recientes";
const TITLE = "Prensa";
const LINK_LABEL = "Ver todos";
const LINK_HREF = "/prensa";

export const PrensaHome = () => (
  <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
    <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-20">
      <header className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-900">
            {EYEBROW}
          </span>
          <h2 className="text-4xl font-semibold uppercase tracking-tight text-neutral-900 sm:text-5xl">
            {TITLE}
          </h2>
        </div>

        <Link
          href={LINK_HREF}
          className="pb-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-900 underline underline-offset-4 transition-opacity duration-200 hover:opacity-70"
        >
          {LINK_LABEL}
        </Link>
      </header>

      <PrensaGrid
        notas={NOTAS_PRENSA.slice(0, PRENSA_NOTAS_HOME)}
        className="max-w-4xl"
      />
    </div>
  </section>
);
