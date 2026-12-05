export const NAV_LINKS = [
  { label: "Experiencia López Couture", href: "/experiencia-lopez-couture" },
  { label: "Conoce a Diego", href: "/conoce-a-diego" },
  { label: "Colecciones", href: "/colecciones" },
  { label: "Reserva una Cita", href: "/reserva" },
  { label: "Prensa", href: "/prensa" },
] as const;

export const LANGUAGES = ["ES", "EN"] as const;

export const IMAGES_PER_COLLECTION = 4;

// Colecciones fijas del GalleryGrid de la home, en orden
export const HOME_COLECCION_SLUGS = ["diciembre-25", "melanstalgia"] as const;

export const SLIDER_GALLERY_SLIDE_COUNT = 5;

// Rutas con header claro (texto y logo negros). Coincidencia exacta
export const LIGHT_HEADER_ROUTES = [
  "/second-dress",
  "/colecciones",
  "/prensa",
  "/generos",
] as const;

export const COLECCION_CATEGORIAS = ["Nupcial", "Intimate"] as const;

// CTA de contacto compartido (ConoceCta, ExperienciaCta)
// TODO: reemplazar por link de WhatsApp (wa.me) cuando esté el número
export const CONTACT_CTA_HREF = "/reserva#formulario";
