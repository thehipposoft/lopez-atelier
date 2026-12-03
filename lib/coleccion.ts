import type {
  Coleccion,
  ImagenOriginal,
  WPColeccionRaw,
} from "@/types/coleccion";
import type { WPMediaRaw } from "@/types/secondDress";
import {
  REVALIDATE_SECONDS,
  WP_API_BASE_URL,
  WP_MAX_PER_PAGE,
  WPFetchError,
  wpFetch,
} from "@/lib/wordpress";

const COLECCION_ENDPOINT = `${WP_API_BASE_URL}/coleccion`;

const mapWPColeccionToColeccion = (raw: WPColeccionRaw): Coleccion => {
  const acf = Array.isArray(raw.acf) ? {} : (raw.acf ?? {});

  return {
    id: raw.id,
    slug: raw.slug,
    titulo: raw.title.rendered,
    fecha: raw.fecha,
    categoria: acf.categoria ?? "",
    descripcion: acf.descripcion ?? "",
    galeria: raw.galeria,
  };
};

export const getColecciones = async (): Promise<Coleccion[]> => {
  const response = await fetch(COLECCION_ENDPOINT, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new WPFetchError(
      `No se pudo obtener el listado de colecciones (${response.status})`,
      response.status
    );
  }

  const raw = (await response.json()) as WPColeccionRaw[];

  return raw
    .map(mapWPColeccionToColeccion)
    .filter((coleccion) => coleccion.galeria.length > 0);
};

export const getColeccionBySlug = async (
  slug: string
): Promise<Coleccion | null> => {
  const response = await fetch(
    `${COLECCION_ENDPOINT}?slug=${encodeURIComponent(slug)}`,
    { next: { revalidate: REVALIDATE_SECONDS } }
  );

  if (!response.ok) {
    throw new WPFetchError(
      `No se pudo obtener la colección "${slug}" (${response.status})`,
      response.status
    );
  }

  const raw = (await response.json()) as WPColeccionRaw[];

  if (raw.length === 0) {
    return null;
  }

  return mapWPColeccionToColeccion(raw[0]);
};

export const getColeccionById = async (
  id: number
): Promise<Coleccion | null> => {
  const response = await fetch(`${COLECCION_ENDPOINT}/${id}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new WPFetchError(
      `No se pudo obtener la colección #${id} (${response.status})`,
      response.status
    );
  }

  const raw = (await response.json()) as WPColeccionRaw;

  return mapWPColeccionToColeccion(raw);
};

const getOriginalesByIds = async (
  ids: number[]
): Promise<Map<number, ImagenOriginal>> => {
  if (ids.length === 0) {
    return new Map();
  }

  const response = await wpFetch(
    `/media?include=${ids.join(",")}&per_page=${WP_MAX_PER_PAGE}&_fields=id,source_url,media_details`,
    "No se pudieron obtener las imágenes originales"
  );
  const raw = (await response.json()) as WPMediaRaw[];

  return new Map(
    raw.map((media) => [
      media.id,
      {
        url: media.source_url,
        width: media.media_details.width,
        height: media.media_details.height,
      },
    ])
  );
};

// Colecciones por slug (en el orden dado), con las primeras `imageCount`
// imágenes enriquecidas con su archivo original
export const getColeccionesBySlugs = async (
  slugs: readonly string[],
  imageCount: number
): Promise<Coleccion[]> => {
  const results = await Promise.all(slugs.map(getColeccionBySlug));
  const colecciones = results
    .filter((coleccion): coleccion is Coleccion => coleccion !== null)
    .map((coleccion) => ({
      ...coleccion,
      galeria: coleccion.galeria.slice(0, imageCount),
    }));

  const originales = await getOriginalesByIds(
    colecciones.flatMap((coleccion) => coleccion.galeria.map((img) => img.id))
  );

  return colecciones.map((coleccion) => ({
    ...coleccion,
    galeria: coleccion.galeria.map((imagen) => ({
      ...imagen,
      original: originales.get(imagen.id),
    })),
  }));
};
