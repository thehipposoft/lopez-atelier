import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RouteTransition } from "@/components/RouteTransition";
import { inter, garet } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOPEZ ATELIER",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${garet.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        {/* Suspense: useSearchParams no fuerza render en cliente de todo el layout */}
        <Suspense fallback={null}>
          <RouteTransition />
        </Suspense>
      </body>
    </html>
  );
}
