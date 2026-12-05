type PageIntroProps = {
  title: string;
  paragraphs: [string, string];
};

// Encabezado de 3 columnas: título con línea + dos párrafos (\n = salto de línea)
export const PageIntro = ({ title, paragraphs }: PageIntroProps) => (
  <header className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-x-6">
    <div className="flex flex-col gap-4 md:px-3">
      <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-900">
        {title}
      </h1>
      <span className="block h-px w-10 bg-neutral-200" />
    </div>

    {paragraphs.map((paragraph) => (
      <p
        key={paragraph}
        className="whitespace-pre-line font-garet text-sm leading-snug text-neutral-600 md:px-3 md:pt-2"
      >
        {paragraph}
      </p>
    ))}
  </header>
);
