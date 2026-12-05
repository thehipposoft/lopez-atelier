import { Hero } from "@/components/Hero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SecondDressHome } from "@/components/SecondDressHome";
import { AboutComponent } from "@/components/AboutComponent";
import { BrlBanner } from "@/components/BrlBanner";
import { ContactForm } from "@/components/ContactForm";
import { ExperienciaHome } from "@/components/ExperienciaHome";
import { PrensaHome } from "@/components/PrensaHome";
import { getColeccionesBySlugs } from "@/lib/coleccion";
import { HOME_COLECCION_SLUGS, IMAGES_PER_COLLECTION } from "@/lib/constants";
import { getSecondDresses } from "@/lib/secondDress";

export default async function Home() {
  // Fetch en paralelo
  const [colecciones, secondDresses] = await Promise.all([
    getColeccionesBySlugs(HOME_COLECCION_SLUGS, IMAGES_PER_COLLECTION),
    getSecondDresses(),
  ]);

  return (
    <main>
      <Hero />
      <GalleryGrid colecciones={colecciones} />
      <SecondDressHome secondDresses={secondDresses} />
      <ExperienciaHome />
      <AboutComponent />
      <BrlBanner />
      <PrensaHome />
      <ContactForm />
    </main>
  );
}
