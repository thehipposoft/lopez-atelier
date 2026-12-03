"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const EYEBROW = "Diego López";
const CATALOGO_LINK_LABEL = "Ver catálogo de géneros disponibles";
const CATALOGO_LINK_HREF = "#";

type ConoceSection = {
  imageSide: "left" | "right";
  image: string;
  imageAlt: string;
  // Solo el retrato de Diego lleva marco de fondo
  isFramed?: boolean;
  paragraphs: string[];
};

// Marco de fondo + imagen interior (542×593, igual que conoce-2/3)
const FRAME_SRC = "/assets/images/about/aboutbg.webp";
const FRAME_WIDTH = 742;
const FRAME_HEIGHT = 778;
const INNER_IMAGE_WIDTH = 542;
const INNER_IMAGE_HEIGHT = 593;

const SECTIONS: ConoceSection[] = [
  {
    imageSide: "left",
    image: "/assets/images/about/diego-about.png",
    imageAlt: "Diego López",
    isFramed: true,
    paragraphs: [
      "Diseñar vestidos de novia es, para mí, un acto profundamente artesanal. Cada puntada, cada tela elegida, cada forma que toma un diseño, es parte de un lenguaje que viene a mí ancestralmente. Trabajo con técnicas que aprendí de manos expertas, con un respeto absoluto por los oficios que nos preceden y nos enseñan a mirar el detalle con otra profundidad.",
      "Pero también creo en el poder de la innovación. En este atelier no se trata de elegir entre lo tradicional o lo contemporáneo: acá las dos cosas conviven.",
      "Incorporamos tecnologías que potencian la precisión, la personalización y nos permiten mantener vivas las técnicas de siempre, llevándolas a su mejor versión, en tiempo presente.",
    ],
  },
  {
    imageSide: "right",
    image: "/assets/images/conoce-a-diego/conoce-2.webp",
    imageAlt: "Manos ajustando el corsé de un vestido de novia",
    paragraphs: [
      "Cada diseño que creamos con mi equipo es exclusivo. No porque sea costoso o inalcanzable, sino porque está hecho para cada una de ustedes. Desde su esencia, desde su historia, desde su cuerpo.",
      "El lujo, para mí, es eso: lo que se hace con tiempo, con saber, con dedicación, con el alma. Lo que no se repite. Lo que respira humanidad.",
      "Si sentís que este es el tipo de vestido con el que querés caminar hacia una nueva etapa, escribinos. Estamos para escuchar tu historia y crear juntos algo que cuente quién sos.",
    ],
  },
  {
    imageSide: "left",
    image: "/assets/images/conoce-a-diego/conoce-3.webp",
    imageAlt: "Detalle textil de un vestido de López Atelier",
    paragraphs: [
      "Cada textil tiene su propio lenguaje. Algunos susurran suavidad, otros imponen presencia. Elegir la tela correcta no es solo una cuestión técnica, es también una decisión emocional.",
      "Porque las telas transmiten. Un mikado habla de estructura y elegancia. Un encaje evoca romanticismo y delicadeza. La pedrería expresa brillo, intención y carácter.",
      "En López Atelier creemos que el alma del vestido se completa cuando el textil y la morfología dialogan. Solo ahí, la silueta cobra vida.",
    ],
  },
];

export const ConoceComponent = () => {
  const container = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      sectionRefs.current.forEach((section) => {
        if (!section) {
          return;
        }

        gsap.from(section.querySelectorAll(".image"), {
          scrollTrigger: { trigger: section, start: "15% center" },
          opacity: 0,
          duration: 1.2,
        });

        gsap.from(section.querySelectorAll(".reveal"), {
          scrollTrigger: { trigger: section, start: "20% center" },
          opacity: 0,
          yPercent: 25,
          duration: 0.6,
          stagger: 0.15,
        });
      });
    },
    { scope: container }
  );

  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
      <Image
        src="/assets/images/background-logo.png"
        alt=""
        width={642}
        height={601}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 w-[55%] max-w-none sm:w-[38%]"
      />

      <div ref={container} className="relative mx-auto flex max-w-6xl flex-col gap-24">
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-900">
          {EYEBROW}
        </span>

        {SECTIONS.map((section, index) => (
          <div
            key={index}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className={`flex flex-col gap-8 md:gap-16 ${
              section.imageSide === "right"
                ? "md:flex-row-reverse"
                : "md:flex-row"
            }`}
          >
            <div className="md:w-1/2">
              {section.isFramed ? (
                <div className="relative aspect-742/778 w-[78vw] max-w-[380px] sm:max-w-[420px]">
                  <Image
                    src={FRAME_SRC}
                    alt=""
                    width={FRAME_WIDTH}
                    height={FRAME_HEIGHT}
                    aria-hidden="true"
                    className="h-full w-full object-contain"
                  />
                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    width={INNER_IMAGE_WIDTH}
                    height={INNER_IMAGE_HEIGHT}
                    className="image absolute left-[16%] top-[10%] w-[73%] object-cover"
                  />
                </div>
              ) : (
                <Image
                  src={section.image}
                  alt={section.imageAlt}
                  width={INNER_IMAGE_WIDTH}
                  height={INNER_IMAGE_HEIGHT}
                  sizes="(min-width: 768px) 460px, 100vw"
                  className={`image h-auto w-full object-cover md:max-w-115 ${
                    section.imageSide === "right" ? "md:ml-auto" : ""
                  }`}
                />
              )}
            </div>

            <div
              className={`flex flex-col gap-5 md:w-1/2 ${
                section.isFramed ? "justify-center" : "md:max-w-sm md:pt-10"
              } ${section.imageSide === "right" ? "md:mx-auto" : ""}`}
            >
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className="reveal text-sm leading-relaxed text-neutral-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}

        <Link
          href={CATALOGO_LINK_HREF}
          className="ml-auto w-fit text-xs font-medium uppercase tracking-[0.15em] text-neutral-900 underline underline-offset-4 transition-opacity duration-200 hover:opacity-70"
        >
          {CATALOGO_LINK_LABEL}
        </Link>
      </div>
    </section>
  );
};
