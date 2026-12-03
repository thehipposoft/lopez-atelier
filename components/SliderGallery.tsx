import Image from "next/image";
import Link from "next/link";
import { SLIDER_GALLERY_SLIDE_COUNT } from "@/lib/constants";

export type SliderGalleryItem = {
  id: number;
  titulo: string;
  foto: {
    url: string;
    alt: string;
    width: number;
    height: number;
  } | null;
};

export type SliderGalleryProps = {
  title: string;
  year: number;
  textLink: string;
  link: string;
  items: SliderGalleryItem[];
};

type SlideCaptionProps = Omit<SliderGalleryProps, "items">;

export const SliderGallery = ({
  title,
  year,
  textLink,
  link,
  items,
}: SliderGalleryProps) => (
  <section className="bg-white px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
    <div className="relative mx-auto max-w-6xl">
      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto scrollbar-none [-ms-overflow-style:none]">
        {items.slice(0, SLIDER_GALLERY_SLIDE_COUNT).map((item) => (
          <div
            key={item.id}
            className="relative aspect-5/6 w-72 shrink-0 snap-start overflow-hidden bg-neutral-200 sm:w-96 lg:w-105"
          >
            {item.foto && (
              <Image
                src={item.foto.url}
                alt={item.foto.alt || item.titulo}
                fill
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 288px"
                className="object-cover"
              />
            )}
          </div>
        ))}
      </div>

      <SlideCaption title={title} year={year} textLink={textLink} link={link} />
    </div>
  </section>
);

const SlideCaption = ({ title, year, textLink, link }: SlideCaptionProps) => (
  <div className="absolute bottom-4 left-4 flex items-center gap-3 bg-white px-4 py-2">
    <span className="text-sm text-neutral-900">{title}</span>
    <span className="text-sm text-neutral-400">{year}</span>
    <Link
      href={link}
      className="text-xs font-medium uppercase tracking-[0.1em] text-neutral-900 underline underline-offset-4 transition-opacity duration-200 hover:opacity-70"
    >
      {textLink}
    </Link>
  </div>
);
