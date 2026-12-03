import { SecondaryGrid } from "@/components/SecondaryGrid";
import type { SecondDress } from "@/types/secondDress";

const TITLE = "Second Dress";

const PARAGRAPH_PRIMARY =
  "Hay un momento de la boda donde todo cambia. Ya diste el “sí”, brindaste, abrazaste a quienes más querías... y llega el momento de disfrutar sin límites.";

const PARAGRAPH_SECONDARY =
  "Pensados para seguir sintiéndote increíble, con la misma exclusividad y el mismo nivel de diseño, pero con la libertad de bailar, celebrar y vivir cada instante de tu boda.";

const CTA_LABEL = "Quiero más información";
const CTA_HREF = "/reserva";

const EMPTY_MESSAGE = "No hay second dress publicados todavía.";

type SecondDressesPageProps = {
  secondDresses: SecondDress[];
};

export const SecondDressesPage = ({ secondDresses }: SecondDressesPageProps) => (
  <main className="bg-white px-6 pb-24 pt-36 sm:px-10 sm:pt-44 lg:px-14 lg:pt-56">
    <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-20">
      <header className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-x-6">
        <div className="flex flex-col gap-4 md:px-3">
          <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-900">
            {TITLE}
          </h1>
          <span className="block h-px w-10 bg-neutral-200" />
        </div>

        <p className="font-garet text-sm leading-snug text-neutral-600 md:px-3 md:pt-2">
          {PARAGRAPH_PRIMARY}
        </p>

        <p className="font-garet text-sm leading-snug text-neutral-600 md:px-3 md:pt-2">
          {PARAGRAPH_SECONDARY}
        </p>
      </header>

      {secondDresses.length === 0 ? (
        <p className="text-center text-sm text-neutral-500">{EMPTY_MESSAGE}</p>
      ) : (
        <SecondaryGrid
          items={secondDresses}
          ctaLabel={CTA_LABEL}
          ctaHref={CTA_HREF}
        />
      )}
    </div>
  </main>
);
