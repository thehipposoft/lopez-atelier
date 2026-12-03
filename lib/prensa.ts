import type { NotaPrensa } from "@/types/prensa";

// Dimensiones de las imágenes en /assets/images/prensa
export const PRENSA_IMAGE_WIDTH = 467;
export const PRENSA_IMAGE_HEIGHT = 225;
export const PRENSA_NOTAS_POR_PAGINA = 4;
export const PRENSA_NOTAS_HOME = 4;

export const NOTAS_PRENSA: NotaPrensa[] = [
  {
    id: 1,
    titulo:
      "Transparencias, estructuras y flores escultóricas: las claves nupciales que dejó el segundo día de Bridal Runway Latam 2026",
    descripcion:
      "Desde corsetería arquitectónica hasta bordados artesanales, transparencias y volúmenes románticos, el segundo día de Bridal Runway Latam dejó en claro cuáles serán las grandes tendencias que marcarán la moda nupcial en 2026.",
    imagen: "/assets/images/prensa/prensa-1.png",
    medio: "Para Ti",
    fecha: "13.5.26",
    url: "https://www.parati.com.ar/moda/transparencias-estructuras-y-flores-escultoricas-las-claves-nupciales-que-dejo-el-segundo-dia-de-bridal-runway-latam-2026/",
  },
  {
    id: 2,
    titulo:
      "De Laurencio Adot a Nuria Bueno, los diseñadores muestran sus colecciones Bridal en Buenos Aires",
    descripcion:
      "Diego López, Ofelia Otello, Deblanco y Valenzuela Couture también mostraron sus diseños en la pasarela del Bridal Runway Latam.",
    imagen: "/assets/images/prensa/prensa-2.png",
    medio: "TN",
    fecha: "14.5.26",
    url: "https://tn.com.ar/estilo/eventos/2026/05/14/de-laurencio-adot-a-nuria-bueno-los-disenadores-muestran-sus-colecciones-bridal-en-buenos-aires/",
  },
  {
    id: 3,
    titulo: "Bridal Runway Latam: alta costura para bodas",
    descripcion:
      "Durante tres días, Buenos Aires fue escenario de una conversación estética que excedió al vestido blanco. Bridal Runway Latam reunió a algunos de los nombres más relevantes del diseño nupcial para demostrar que la novia contemporánea ya no responde a una única narrativa.",
    imagen: "/assets/images/prensa/prensa-3.png",
    medio: "Marie Claire",
    fecha: "14.5.26",
    url: "https://marieclaire.perfil.com/noticias/amp/moda/alta-costura-para-el-si-el-nuevo-lenguaje-bridal.phtml",
  },
  {
    id: 4,
    titulo:
      "López Atelier. Marca cordobesa debuta en la alfombra roja de la FIA de la mano de Valentina Pertegarini",
    descripcion:
      "Diego López es el diseñador que eligió la campeona mundial de Dakar para que esté a cargo de su estilismo.",
    imagen: "/assets/images/prensa/prensa-4.png",
    medio: "La Voz",
    fecha: "05.12.25",
    url: "https://www.lavoz.com.ar/espectaculos/mira/marca-cordobesa-debuta-en-la-alfombra-roja-de-la-fia-de-la-mano-de-valentina-pertegarini/",
  },
  {
    id: 5,
    titulo: "El diseñador cordobés Diego López llega al Bridal Runway Latam",
    descripcion:
      "Hasta el 29 de mayo, el Bridal Runway Latam celebra su tercera edición en un escenario de lujo: la Mansión del Four Seasons en Buenos Aires.",
    imagen: "/assets/images/prensa/prensa-5.png",
    medio: "Fashion Network",
    fecha: "28.5.25",
    url: "https://bo.fashionnetwork.com/news/El-disenador-cordobes-diego-lopez-llega-al-bridal-runway-latam,1734666.html",
  },
  {
    id: 6,
    titulo:
      "Bridal Runway Latam. El cordobés Diego López innova con una propuesta de sastrería para novias",
    descripcion:
      "El diseñador es el primer cordobés en exponer una colección en este evento de alta costura internacional, y lo hará con una propuesta novedosa.",
    imagen: "/assets/images/prensa/prensa-6.png",
    medio: "La Voz",
    fecha: "22.5.25",
    url: "https://www.lavoz.com.ar/espectaculos/mira/el-cordobes-diego-lopez-innova-con-una-propuesta-de-sastreria-para-novias/",
  },
];
