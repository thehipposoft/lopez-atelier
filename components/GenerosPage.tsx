import { PageIntro } from "@/components/PageIntro";
import { SecondaryGrid } from "@/components/SecondaryGrid";
import { GENEROS } from "@/lib/generos";

const TITLE = "Nuestros géneros";

const PARAGRAPH_PRIMARY =
  "Cada textil tiene su propio lenguaje.\nAlgunos susurran suavidad, otros imponen presencia.\nElegir la tela correcta no es solo una cuestión técnica, es también una decisión emocional.\nPorque las telas transmiten.";

const PARAGRAPH_SECONDARY =
  "Un mikado habla de estructura y elegancia.\nUn encaje evoca romanticismo y delicadeza.\nLa pedrería expresa brillo, intención y carácter.\nEl alma del vestido se completa cuando el textil y la morfología dialogan.\nSolo ahí, la silueta cobra vida.";

const CTA_LABEL = "Quiero más información";
const CTA_HREF = "/reserva";

export const GenerosPage = () => (
  <main className="bg-white px-6 pb-24 pt-36 sm:px-10 sm:pt-44 lg:px-14 lg:pt-56">
    <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-20">
      <PageIntro
        title={TITLE}
        paragraphs={[PARAGRAPH_PRIMARY, PARAGRAPH_SECONDARY]}
      />

      {/* Proporción fija: las fotos originales mezclan verticales y cuadradas */}
      <SecondaryGrid
        items={GENEROS}
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
        imageClassName="aspect-13/20 object-cover"
      />
    </div>
  </main>
);
