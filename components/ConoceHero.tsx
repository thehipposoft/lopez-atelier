import Image from "next/image";

export const ConoceHero = () => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-700">
    <Image
      src="/assets/images/conoce-a-diego/conoce-a-diego.webp"
      alt=""
      fill
      priority
      aria-hidden="true"
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/50" />

    <div className="relative flex flex-col items-center gap-6 px-6 text-center text-white">
      <h1 className="text-4xl uppercase tracking-[0.15em] sm:text-5xl lg:text-6xl">
        Conoce a Diego
      </h1>
      <span className="h-px w-16 bg-white/60" />
    </div>
  </section>
);
