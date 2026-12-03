export type ImagenOriginal = {
  url: string;
  width: number;
  height: number;
};

export type GaleriaImagen = {
  id: number;
  url: string;
  thumb: string;
  alt: string;
  // Archivo original de WP, solo en las imágenes enriquecidas (lightbox)
  original?: ImagenOriginal;
};

export type Coleccion = {
  id: number;
  slug: string;
  titulo: string;
  fecha: string;
  categoria: string;
  descripcion: string;
  galeria: GaleriaImagen[];
};

type WPColeccionAcf = {
  categoria?: string;
  descripcion?: string;
};

export type WPColeccionRaw = {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  fecha: string;
  galeria: GaleriaImagen[];
  // ACF devuelve [] cuando no hay campos cargados
  acf?: WPColeccionAcf | [];
};
