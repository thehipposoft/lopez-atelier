"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LANGUAGES, LIGHT_HEADER_ROUTES, NAV_LINKS } from "@/lib/constants";

const SCROLL_THRESHOLD_PX = 16;
const MENU_TRANSITION_DURATION_S = 0.5;
const MENU_TRANSITION_DISTANCE_PX = 16;

const isActiveLink = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

// Clases por variante; strings completos para que Tailwind los detecte
const HEADER_THEMES = {
  dark: {
    logo: { src: "/assets/images/logo-white.png", width: 80, height: 80 },
    logoWidth: { top: "w-20", scrolled: "w-13" },
    text: "text-white",
    menuBg: "bg-neutral-950",
    scrolledBg: "bg-neutral-950/50 backdrop-blur-md",
    linkActive: "text-white",
    linkIdle: "text-white/90",
    linkHover: "hover:text-white",
    linkMuted: "text-white/60 hover:text-white",
    underline: "after:bg-white",
    bar: "bg-white",
    border: "border-white/10",
    dropdownBg: "bg-neutral-950",
  },
  light: {
    logo: { src: "/assets/images/logo-black.svg", width: 79, height: 107 },
    logoWidth: { top: "w-15", scrolled: "w-10" },
    text: "text-neutral-900",
    menuBg: "bg-white",
    scrolledBg: "bg-white/70 backdrop-blur-md",
    linkActive: "text-neutral-900",
    linkIdle: "text-neutral-900/90",
    linkHover: "hover:text-neutral-900",
    linkMuted: "text-neutral-900/50 hover:text-neutral-900",
    underline: "after:bg-neutral-900",
    bar: "bg-neutral-900",
    border: "border-neutral-900/10",
    dropdownBg: "bg-white",
  },
} as const;

// Exacta: /colecciones/[slug] tiene hero oscuro
const isLightRoute = (pathname: string) =>
  LIGHT_HEADER_ROUTES.some((route) => pathname === route);

export const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuMounted, setIsMenuMounted] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>(
    LANGUAGES[0]
  );
  const mobileNavRef = useRef<HTMLElement>(null);
  const theme = HEADER_THEMES[isLightRoute(pathname) ? "light" : "dark"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openMobileMenu = () => {
    setIsMenuMounted(true);
    setIsMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  useGSAP(
    () => {
      const nav = mobileNavRef.current;

      if (!nav) {
        return;
      }

      if (isMenuOpen) {
        gsap.fromTo(
          nav,
          { opacity: 0, y: -MENU_TRANSITION_DISTANCE_PX },
          {
            opacity: 1,
            y: 0,
            duration: MENU_TRANSITION_DURATION_S,
            ease: "power2.out",
          }
        );
      } else {
        gsap.to(nav, {
          opacity: 0,
          y: -MENU_TRANSITION_DISTANCE_PX,
          duration: MENU_TRANSITION_DURATION_S,
          ease: "power2.in",
          onComplete: () => setIsMenuMounted(false),
        });
      }
    },
    { dependencies: [isMenuOpen] }
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${theme.text} transition-colors duration-500 ${
        isMenuMounted
          ? theme.menuBg
          : isScrolled
            ? theme.scrolledBg
            : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 px-10 sm:px-10 lg:justify-center lg:px-14 lg:gap-10 transition-[padding] duration-500 ${
          isScrolled ? "py-2" : "py-4"
        }`}
      >
        <Link
          href="/"
          className="flex flex-col items-center gap-1 transition-opacity duration-200 hover:opacity-80"
        >
          <Image
            src={theme.logo.src}
            alt="López Couture"
            width={theme.logo.width}
            height={theme.logo.height}
            priority
            className={`h-auto transition-[width] duration-500 ${
              isScrolled ? theme.logoWidth.scrolled : theme.logoWidth.top
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-16 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left ${theme.underline} after:transition-transform after:duration-500 after:content-[''] ${theme.linkHover} hover:after:scale-x-100 ${
                isActiveLink(pathname, link.href)
                  ? `${theme.linkActive} after:scale-x-100`
                  : `${theme.linkIdle} after:scale-x-0`
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-expanded={isLangOpen}
              aria-haspopup="listbox"
              className={`flex items-center gap-1 text-xs font-medium uppercase tracking-[0.15em] ${theme.linkIdle} transition-colors duration-200 ${theme.linkHover}`}
            >
              {language}
              <ChevronIcon
                className={`size-3 transition-transform duration-200 ${
                  isLangOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLangOpen && (
              <ul
                role="listbox"
                className={`absolute right-0 mt-3 min-w-20 rounded-md border py-1 shadow-lg ${theme.border} ${theme.dropdownBg}`}
              >
                {LANGUAGES.map((lang) => (
                  <li key={lang}>
                    <button
                      type="button"
                      onClick={() => {
                        setLanguage(lang);
                        setIsLangOpen(false);
                      }}
                      className={`block w-full px-3 py-1.5 text-left text-xs uppercase tracking-[0.15em] ${theme.linkIdle} transition-colors duration-200 ${theme.linkHover}`}
                    >
                      {lang}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => (isMenuOpen ? closeMobileMenu() : openMobileMenu())}
          aria-expanded={isMenuOpen}
          aria-label="Abrir menú"
          className="flex flex-col gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-6 ${theme.bar} transition-transform duration-200 ${
              isMenuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 ${theme.bar} transition-opacity duration-200 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-6 ${theme.bar} transition-transform duration-200 ${
              isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {isMenuMounted && (
        <nav
          ref={mobileNavRef}
          className={`flex flex-col gap-6 border-t px-6 py-8 lg:hidden ${theme.border}`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`w-fit text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${theme.linkHover} ${
                isActiveLink(pathname, link.href)
                  ? `${theme.linkActive} underline underline-offset-4`
                  : theme.linkIdle
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex gap-4 pt-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                  language === lang ? theme.linkActive : theme.linkMuted
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 1.5L6 6.5L11 1.5"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
