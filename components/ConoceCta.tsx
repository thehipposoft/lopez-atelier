import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const TITLE = "¿Comenzamos a diseñar tu historia?";
const DESCRIPTION =
  "Agenda una consulta privada con Diego para descubrir el potencial de tu visión y comenzar el viaje hacia el vestido de tus sueños.";
const CTA_LABEL = "Enviar Consulta";
// TODO: reemplazar por link de WhatsApp (wa.me) cuando esté el número
const CTA_HREF = "/reserva#formulario";

export const ConoceCta = () => (
  <section className="border-t border-neutral-100 bg-white px-6 py-24 sm:px-10 sm:py-32 lg:px-14">
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
      <h2 className="text-2xl text-neutral-900 sm:text-3xl">{TITLE}</h2>

      <p className="max-w-xl text-sm leading-relaxed text-neutral-600">
        {DESCRIPTION}
      </p>

      <Link
        href={CTA_HREF}
        className="mt-6 flex w-full items-center justify-center gap-3 bg-black px-10 py-4 text-xs font-medium text-white transition-opacity duration-200 hover:opacity-90 sm:w-auto sm:min-w-[208px]"
      >
        {CTA_LABEL}
        <WhatsAppIcon className="size-5" />
      </Link>
    </div>
  </section>
);
