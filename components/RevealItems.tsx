"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ITEM_SELECTOR = "[data-reveal]";
const REVEAL_DURATION_S = 0.8;
const REVEAL_DISTANCE_PX = 32;
const REVEAL_STAGGER_S = 0.12;
const REVEAL_START = "top 85%";

type RevealItemsProps = {
  children: ReactNode;
  className?: string;
};

// Entrada escalonada de los hijos marcados con data-reveal al entrar en viewport
export const RevealItems = ({ children, className }: RevealItemsProps) => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(ITEM_SELECTOR);

      gsap.set(items, { opacity: 0, y: REVEAL_DISTANCE_PX });

      ScrollTrigger.batch(items, {
        start: REVEAL_START,
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: REVEAL_DURATION_S,
            stagger: REVEAL_STAGGER_S,
            ease: "power3.out",
          }),
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
};
