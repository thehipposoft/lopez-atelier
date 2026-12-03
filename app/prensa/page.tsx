import type { Metadata } from "next";
import { PrensaComponent } from "@/components/PrensaComponent";
import { NOTAS_PRENSA, PRENSA_NOTAS_POR_PAGINA } from "@/lib/prensa";

export const metadata: Metadata = {
  title: "Prensa | LOPEZ ATELIER",
};

const FIRST_PAGE = 1;

export default async function PrensaPage(props: PageProps<"/prensa">) {
  const { pagina } = await props.searchParams;
  const totalPages = Math.ceil(NOTAS_PRENSA.length / PRENSA_NOTAS_POR_PAGINA);

  // Página válida dentro de [1, totalPages]
  const requested = Number(Array.isArray(pagina) ? pagina[0] : pagina);
  const currentPage = Number.isInteger(requested)
    ? Math.min(Math.max(requested, FIRST_PAGE), totalPages)
    : FIRST_PAGE;

  const start = (currentPage - 1) * PRENSA_NOTAS_POR_PAGINA;
  const notas = NOTAS_PRENSA.slice(start, start + PRENSA_NOTAS_POR_PAGINA);

  return (
    <PrensaComponent
      notas={notas}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
