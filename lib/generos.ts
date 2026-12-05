import type { SecondaryGridItem } from "@/components/SecondaryGrid";

const GENEROS_YEAR = 2025;
const GENEROS_PATH = "/assets/images/generos";

type GeneroSource = {
  nombre: string;
  file: string;
  width: number;
  height: number;
};

// Medidas reales de cada archivo en /assets/images/generos
const GENEROS_SOURCE: GeneroSource[] = [
  { nombre: "Pedrería Italiana", file: "generos-1.png", width: 415, height: 767 },
  { nombre: "Tul de Seda perlado", file: "generos-2.png", width: 462, height: 762 },
  { nombre: "Tul bordado Europeo", file: "generos-3.webp", width: 1024, height: 1024 },
  { nombre: "Guipiure Importado", file: "generos-4.webp", width: 1024, height: 1024 },
  { nombre: "Raso Francés", file: "generos-5.webp", width: 1024, height: 1024 },
  { nombre: "Tul francés bordado", file: "generos-6.webp", width: 463, height: 778 },
];

export const GENEROS: SecondaryGridItem[] = GENEROS_SOURCE.map(
  (genero, index) => ({
    id: index + 1,
    titulo: genero.nombre,
    tag: genero.nombre,
    year: GENEROS_YEAR,
    foto: {
      url: `${GENEROS_PATH}/${genero.file}`,
      alt: `Detalle de ${genero.nombre}`,
      width: genero.width,
      height: genero.height,
    },
  })
);
