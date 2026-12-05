import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CONTACT_CTA_HREF } from "@/lib/constants";

const TITLE = "¿Lista para nuestra primera cita?";
const DESCRIPTION =
  "Reservá tu cita en nuestro Atelier y viví la experiencia de diseñar tu vestido a medida.";
const CTA_LABEL = "Contactarme ahora";
const IMAGE_SRC = "/assets/images/experiencia/cntact.webp";
const IMAGE_ALT = "Manos de una novia sobre el encaje de su vestido";

export const ExperienciaCta = () => (
  <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-neutral-900 px-6 py-24 text-white sm:min-h-[600px] sm:px-10 lg:px-14">
    <Image
      src={IMAGE_SRC}
      alt={IMAGE_ALT}
      fill
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/55" />

    <div className="relative flex max-w-xl flex-col items-center gap-8 text-center">
      <h2 className="text-3xl sm:text-4xl">{TITLE}</h2>

      <p className="max-w-md text-sm leading-snug tracking-wide text-white/90 sm:text-base">
        {DESCRIPTION}
      </p>

      <Link
        href={CONTACT_CTA_HREF}
        className="mt-4 flex w-full items-center justify-center gap-3 bg-black px-10 py-4 text-xs font-medium text-white transition-opacity duration-200 hover:opacity-85 sm:w-auto sm:min-w-72"
      >
        {CTA_LABEL}
        <WhatsAppIcon className="size-5" />
      </Link>
    </div>
  </section>
);
