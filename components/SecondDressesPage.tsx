import { PageIntro } from "@/components/PageIntro";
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
      <PageIntro
        title={TITLE}
        paragraphs={[PARAGRAPH_PRIMARY, PARAGRAPH_SECONDARY]}
      />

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
