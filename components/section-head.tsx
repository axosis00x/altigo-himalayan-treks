/** Centred section title over a large ghosted word. */
export default function SectionHead({
  eyebrow,
  title,
  description,
  shadow,
}: {
  eyebrow: string;
  title: string;
  description: string;
  shadow: string;
}) {
  return (
    <div className="relative isolate mb-8 overflow-x-clip text-center md:mb-10">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-4xl font-black tracking-[0.16em] whitespace-nowrap text-white/10 uppercase select-none sm:text-7xl md:text-8xl lg:text-9xl"
      >
        {shadow}
      </span>
      <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
        {description}
      </p>
    </div>
  );
}
