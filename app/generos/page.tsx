import type { Metadata } from "next";
import { GenerosPage } from "@/components/GenerosPage";

export const metadata: Metadata = {
  title: "Nuestros géneros | LOPEZ ATELIER",
};

export default function GenerosRoute() {
  return <GenerosPage />;
}
