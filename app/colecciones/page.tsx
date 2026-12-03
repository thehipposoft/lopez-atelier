import { ColeccionesListado } from "@/components/ColeccionesListado";
import { getColecciones } from "@/lib/coleccion";

const TITLE = "Colecciones";
const TAGLINE_LINES = [
  "El archivo de nuestras visiones más íntimas.",
  "Nupcial, intimate y piezas de atelier.",
];
const EMPTY_MESSAGE = "No hay colecciones publicadas todavía.";

export default async function ColeccionesPage() {
  const colecciones = await getColecciones();

  return (
    <main className="bg-white px-6 pb-24 pt-36 sm:px-10 sm:pt-44 lg:px-14 lg:pt-52">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 sm:gap-16">
        <header className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center md:gap-x-6">
          <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-900 md:px-2">
            {TITLE}
          </h1>

          <div className="flex w-fit flex-col items-center gap-5 md:col-span-2">
            <p className="text-xs uppercase leading-loose tracking-[0.35em] text-neutral-500 sm:text-sm">
              {TAGLINE_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <span className="h-px w-10 bg-neutral-200" />
          </div>
        </header>

        {colecciones.length === 0 ? (
          <p className="text-center text-sm text-neutral-500">{EMPTY_MESSAGE}</p>
        ) : (
          <ColeccionesListado colecciones={colecciones} />
        )}
      </div>
    </main>
  );
}
