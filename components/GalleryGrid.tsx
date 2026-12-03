"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { IMAGES_PER_COLLECTION } from "@/lib/constants";
import type { Coleccion, GaleriaImagen } from "@/types/coleccion";

const TRACK_SELECTOR = "[data-track]";
const TRACK_SHIFT_PERCENT = -100;
const SLIDE_DURATION_S = 0.7;
// Medidas de respaldo si no llegó el original de WP
const FALLBACK_IMAGE_SIZE = 1024;

const toLightboxImage = (
  image: GaleriaImagen,
  collectionName: string
): LightboxImage => ({
  id: image.id,
  src: image.original?.url ?? image.url,
  width: image.original?.width ?? FALLBACK_IMAGE_SIZE,
  height: image.original?.height ?? FALLBACK_IMAGE_SIZE,
  alt: image.alt || collectionName,
});

const TILE_LAYOUT = [
  "aspect-4/5 sm:aspect-auto sm:flex-3",
  "aspect-4/5 sm:aspect-auto sm:flex-2",
  "aspect-4/5 sm:aspect-auto sm:flex-2",
  "aspect-4/5 sm:aspect-auto sm:flex-3",
];

type GalleryGridProps = {
  colecciones: Coleccion[];
};

export const GalleryGrid = ({ colecciones }: GalleryGridProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  // null = lightbox cerrado
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: contentRef });

  if (colecciones.length === 0) {
    return null;
  }

  const lastCollectionIndex = colecciones.length - 1;
  const hasMultipleCollections = colecciones.length > 1;
  const nextIndex = activeIndex === lastCollectionIndex ? 0 : activeIndex + 1;
  const activeCollection = colecciones[activeIndex];
  const slides = hasMultipleCollections
    ? [activeCollection, colecciones[nextIndex]]
    : [activeCollection];
  const progressIndex = isTransitioning ? nextIndex : activeIndex;

  const goToNextCollection = contextSafe(() => {
    if (isTransitioning) {
      return;
    }
    setIsTransitioning(true);

    gsap.to(TRACK_SELECTOR, {
      xPercent: TRACK_SHIFT_PERCENT,
      duration: SLIDE_DURATION_S,
      ease: "power2.inOut",
      clearProps: "transform",
      onComplete: () => {
        flushSync(() => {
          setActiveIndex(nextIndex);
          setIsTransitioning(false);
        });
      },
    });
  });

  const openLightbox = (index: number) => {
    if (!isTransitioning) {
      setLightboxIndex(index);
    }
  };

  return (
    <section className="bg-white px-6 py-10 sm:px-10 lg:px-14">
      <div ref={contentRef} className="mx-auto flex max-w-6xl flex-col">
        <div className="relative">
          <div className="overflow-hidden">
            <div data-track className="flex">
              {slides.map((coleccion, index) => (
                <CollectionSlide
                  key={coleccion.id}
                  coleccion={coleccion}
                  isNext={index > 0}
                  onImageClick={openLightbox}
                />
              ))}
            </div>
          </div>

          {hasMultipleCollections && (
            <button
              type="button"
              onClick={goToNextCollection}
              aria-label="Siguiente colección"
              className="absolute right-0 top-0 bg-white pl-3 text-neutral-900 transition-transform duration-200 hover:translate-x-1"
            >
              <ArrowIcon className="size-4" />
            </button>
          )}
        </div>

        <ProgressSlider isLastActive={progressIndex === lastCollectionIndex} />

        <GalleryLinks slug={colecciones[progressIndex].slug} />
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={activeCollection.galeria
            .slice(0, IMAGES_PER_COLLECTION)
            .map((image) => toLightboxImage(image, activeCollection.titulo))}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
};

const CollectionSlide = ({
  coleccion,
  isNext,
  onImageClick,
}: {
  coleccion: Coleccion;
  isNext: boolean;
  onImageClick: (index: number) => void;
}) => (
  <div inert={isNext} className="w-full shrink-0">
    <span className="block text-xs font-medium uppercase tracking-[0.15em] text-neutral-900">
      {coleccion.titulo}
    </span>

    <MosaicGrid
      images={coleccion.galeria.slice(0, IMAGES_PER_COLLECTION)}
      collectionName={coleccion.titulo}
      eager={isNext}
      onImageClick={onImageClick}
    />
  </div>
);

const MosaicGrid = ({
  images,
  collectionName,
  eager,
  onImageClick,
}: {
  images: GaleriaImagen[];
  collectionName: string;
  eager: boolean;
  onImageClick: (index: number) => void;
}) => {
  const firstColumn = images.slice(0, 2);
  const secondColumn = images.slice(2, 4);

  return (
    <div className="mt-6 flex flex-col gap-6 sm:aspect-11/10 sm:grid sm:grid-cols-2">
      <div className="flex flex-col gap-6 sm:h-full">
        {firstColumn.map((image, index) => (
          <ImageTile
            key={image.id}
            image={image}
            alt={image.alt || collectionName}
            eager={eager}
            onClick={() => onImageClick(index)}
            className={TILE_LAYOUT[index]}
          />
        ))}
      </div>
      <div className="flex flex-col gap-6 sm:h-full">
        {secondColumn.map((image, index) => (
          <ImageTile
            key={image.id}
            image={image}
            alt={image.alt || collectionName}
            eager={eager}
            onClick={() => onImageClick(index + 2)}
            className={TILE_LAYOUT[index + 2]}
          />
        ))}
      </div>
    </div>
  );
};

const ImageTile = ({
  image,
  alt,
  eager,
  onClick,
  className,
}: {
  image: GaleriaImagen;
  alt: string;
  eager: boolean;
  onClick: () => void;
  className: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`Ampliar imagen: ${alt}`}
    className={`group relative w-full cursor-pointer overflow-hidden bg-neutral-200 ${className}`}
  >
    <Image
      src={image.url}
      alt={alt}
      fill
      loading={eager ? "eager" : undefined}
      sizes="(min-width: 640px) 50vw, 100vw"
      className="object-cover transition-transform duration-1500 ease-out group-hover:scale-105"
    />
    <ExpandIcon className="absolute right-3 top-3 size-4 text-white drop-shadow" />
  </button>
);

const ProgressSlider = ({ isLastActive }: { isLastActive: boolean }) => (
  <div className="relative mt-8 h-px w-full bg-neutral-200">
    <div
      className={`absolute inset-y-0 left-0 h-px w-1/2 bg-neutral-900 transition-transform duration-500 ease-out ${
        isLastActive ? "translate-x-full" : "translate-x-0"
      }`}
    />
  </div>
);

const LINK_CLASS_NAME =
  "text-xs font-medium uppercase tracking-[0.15em] text-neutral-900 underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-neutral-900";

const GalleryLinks = ({ slug }: { slug: string }) => (
  <div className="flex items-center justify-between pt-6">
    <Link href={`/colecciones/${slug}`} className={LINK_CLASS_NAME}>
      Ver colección completa
    </Link>
    <Link href="/colecciones" className={LINK_CLASS_NAME}>
      Ver todas
    </Link>
  </div>
);

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 10" fill="none" aria-hidden="true" className={className}>
    <path
      d="M0 5H23M18 1L23 5L18 9"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ExpandIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
