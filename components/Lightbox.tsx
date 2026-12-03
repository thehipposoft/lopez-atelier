"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export type LightboxImage = {
  id: number;
  src: string;
  width: number;
  height: number;
  alt: string;
};

const LIGHTBOX_QUALITY = 90;
const OVERLAY_FADE_S = 0.4;
const IMAGE_FADE_S = 0.5;
const IMAGE_SCALE_FROM = 0.97;
// Bloquea el scroll de la página (también ignorado por Lenis)
const SCROLL_LOCK_CLASS = "overflow-hidden";

type LightboxProps = {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

export const Lightbox = ({ images, index, onClose, onChange }: LightboxProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const image = images[index];
  const hasMultiple = images.length > 1;

  const goPrev = () => onChange((index - 1 + images.length) % images.length);
  const goNext = () => onChange((index + 1) % images.length);

  // Teclado + bloqueo de scroll
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && hasMultiple) goPrev();
      if (event.key === "ArrowRight" && hasMultiple) goNext();
    };

    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    window.addEventListener("keydown", handleKey);

    return () => {
      document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
      window.removeEventListener("keydown", handleKey);
    };
  });

  useGSAP(
    () => {
      gsap.from(overlayRef.current, { opacity: 0, duration: OVERLAY_FADE_S });
    },
    { scope: overlayRef }
  );

  // Fundido de la foto al cambiar
  useGSAP(
    () => {
      gsap.from("[data-lightbox-image]", {
        opacity: 0,
        scale: IMAGE_SCALE_FROM,
        duration: IMAGE_FADE_S,
        ease: "power2.out",
      });
    },
    { scope: overlayRef, dependencies: [index] }
  );

  if (!image) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black px-4 py-16 sm:px-20"
    >
      <Image
        key={image.id}
        data-lightbox-image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        quality={LIGHTBOX_QUALITY}
        sizes="100vw"
        priority
        onClick={(event) => event.stopPropagation()}
        className="max-h-full w-auto max-w-full object-contain"
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-5 top-5 cursor-pointer p-2 text-white/80 transition-colors duration-200 hover:text-white"
      >
        <CloseIcon className="size-5" />
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goPrev();
            }}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 cursor-pointer -translate-y-1/2 p-3 text-white/70 transition-colors duration-200 hover:text-white sm:left-5"
          >
            <ChevronIcon className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goNext();
            }}
            aria-label="Foto siguiente"
            className="absolute right-2 top-1/2 cursor-pointer -translate-y-1/2 p-3 text-white/70 transition-colors duration-200 hover:text-white sm:right-5"
          >
            <ChevronIcon className="size-5" />
          </button>

          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-white/60">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
};

const CloseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
    <path
      d="M3 3l14 14M17 3L3 17"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
    />
  </svg>
);

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 12 20" fill="none" aria-hidden="true" className={className}>
    <path
      d="M2 2l8 8-8 8"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
