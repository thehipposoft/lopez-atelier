import Image from "next/image";
import Link from "next/link";

const TITLE = "BRL 26";
const CAPTION = "Bridal Runway Latam 2026";
const LINK_LABEL = "Ver galería";
const LINK_HREF = "/colecciones/bridal-runway-latam-2026";
const IMAGE_SRC = "/assets/images/brl26.webp";
const IMAGE_ALT =
  "Diego López junto a las modelos de su colección en Bridal Runway Latam 2026";

export const BrlBanner = () => (
  <section className="relative flex aspect-4/5 flex-col overflow-hidden bg-neutral-900 text-white sm:aspect-5/2">
    <Image
      src={IMAGE_SRC}
      alt={IMAGE_ALT}
      fill
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/50" />

    <div className="relative flex flex-1 items-center justify-center px-6">
      <h2 className="text-5xl font-bold tracking-wide sm:text-6xl lg:text-7xl">
        {TITLE}
      </h2>
    </div>

    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 pb-8 sm:px-10 sm:pb-10 lg:px-0">
      <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 sm:text-xs">
        {CAPTION}
      </span>
      <Link
        href={LINK_HREF}
        className="w-fit text-[10px] font-medium uppercase tracking-[0.2em] text-white link-underline sm:text-xs"
      >
        {LINK_LABEL}
      </Link>
    </div>
  </section>
);
