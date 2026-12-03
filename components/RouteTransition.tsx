"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TRANSITION_DURATION_S = 0.8;
const TRANSITION_EASE = "power2.inOut";
const BELOW_VIEWPORT = 100;
const ABOVE_VIEWPORT = -100;
// Si la navegación no termina (error, misma URL), destapa igual
const REVEAL_FALLBACK_MS = 4000;
const PRIMARY_MOUSE_BUTTON = 0;

// Devuelve la URL interna a la que navegar, o null si el click no aplica
const getInternalHref = (event: MouseEvent): string | null => {
  if (
    event.defaultPrevented ||
    event.button !== PRIMARY_MOUSE_BUTTON ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return null;
  }

  const anchor = (event.target as Element | null)?.closest("a");

  if (
    !anchor ||
    !anchor.href ||
    anchor.hasAttribute("download") ||
    (anchor.target && anchor.target !== "_self")
  ) {
    return null;
  }

  const url = new URL(anchor.href);
  const current = new URL(window.location.href);

  if (url.origin !== current.origin) {
    return null;
  }

  // Misma página (o solo cambia el hash): sin transición
  if (url.pathname === current.pathname && url.search === current.search) {
    return null;
  }

  return `${url.pathname}${url.search}${url.hash}`;
};

export const RouteTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const isCoveringRef = useRef(false);
  const fallbackRef = useRef<number | undefined>(undefined);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  useGSAP(() => {
    // Posición inicial: debajo del viewport
    gsap.set(overlayRef.current, {
      yPercent: BELOW_VIEWPORT,
      visibility: "visible",
    });
  });

  // Overlay global y persistente: no requiere contextSafe
  const reveal = useCallback(() => {
    if (!isCoveringRef.current) {
      return;
    }

    window.clearTimeout(fallbackRef.current);

    gsap.to(overlayRef.current, {
      yPercent: ABOVE_VIEWPORT,
      duration: TRANSITION_DURATION_S,
      ease: TRANSITION_EASE,
      onComplete: () => {
        gsap.set(overlayRef.current, { yPercent: BELOW_VIEWPORT });
        isCoveringRef.current = false;
      },
    });
  }, []);

  const cover = useCallback(
    (href: string) => {
      isCoveringRef.current = true;

      gsap.to(overlayRef.current, {
        yPercent: 0,
        duration: TRANSITION_DURATION_S,
        ease: TRANSITION_EASE,
        onComplete: () => {
          router.push(href);
          fallbackRef.current = window.setTimeout(reveal, REVEAL_FALLBACK_MS);
        },
      });
    },
    [router, reveal]
  );

  // Intercepta clicks en links internos (capture: antes que next/link)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const href = getInternalHref(event);

      if (!href) {
        return;
      }

      event.preventDefault();

      if (!isCoveringRef.current) {
        cover(href);
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => document.removeEventListener("click", handleClick, true);
  }, [cover]);

  // Nueva ruta renderizada: destapa por arriba
  useEffect(() => {
    reveal();
  }, [routeKey, reveal]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-100 bg-black"
    />
  );
};
