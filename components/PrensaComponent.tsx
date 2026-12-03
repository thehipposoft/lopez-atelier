import Link from "next/link";
import type { ReactNode } from "react";
import { PrensaGrid } from "@/components/PrensaGrid";
import type { NotaPrensa } from "@/types/prensa";

const TITLE = "Prensa";
const PAGE_PARAM = "pagina";

type PrensaComponentProps = {
  notas: NotaPrensa[];
  currentPage: number;
  totalPages: number;
};

export const PrensaComponent = ({
  notas,
  currentPage,
  totalPages,
}: PrensaComponentProps) => (
  <main className="bg-white px-6 pb-24 pt-36 sm:px-10 sm:pt-44 lg:px-14 lg:pt-52">
    <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-900">
          {TITLE}
        </h1>
        <span className="block h-px w-10 bg-neutral-200" />
      </header>

      {/* key: remonta la animación al cambiar de página */}
      <PrensaGrid key={currentPage} notas={notas} className="max-w-3xl">
        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        )}
      </PrensaGrid>
    </div>
  </main>
);

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

const pageHref = (page: number) => `/prensa?${PAGE_PARAM}=${page}`;

const Pagination = ({ currentPage, totalPages }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav
      aria-label="Paginación de prensa"
      className="flex flex-col items-center gap-3 md:items-end"
    >
      <div className="flex border border-neutral-200 text-xs text-neutral-700">
        <PageLink href={hasPrev ? pageHref(currentPage - 1) : null} label="Página anterior">
          <ChevronIcon className="size-3 rotate-90" />
        </PageLink>

        {pages.map((page) => (
          <Link
            key={page}
            href={pageHref(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`flex size-8 items-center justify-center border-l border-neutral-200 transition-colors duration-200 ${
              page === currentPage
                ? "bg-neutral-100 text-neutral-900"
                : "hover:bg-neutral-50"
            }`}
          >
            {page}
          </Link>
        ))}

        <PageLink href={hasNext ? pageHref(currentPage + 1) : null} label="Página siguiente">
          <ChevronIcon className="size-3 -rotate-90" />
        </PageLink>
      </div>

      <span className="text-xs text-neutral-500">
        {currentPage} de {totalPages}
      </span>
    </nav>
  );
};

type PageLinkProps = {
  href: string | null;
  label: string;
  children: ReactNode;
};

const PageLink = ({ href, label, children }: PageLinkProps) => {
  const className =
    "flex size-8 items-center justify-center border-l border-neutral-200 first:border-l-0";

  if (!href) {
    return (
      <span aria-hidden="true" className={`${className} text-neutral-300`}>
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      className={`${className} transition-colors duration-200 hover:bg-neutral-50`}
    >
      {children}
    </Link>
  );
};

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className={className}>
    <path
      d="M1 1.5L6 6.5L11 1.5"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
