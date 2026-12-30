import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Page width and spacing below the fixed navbar. */
export function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32", className)}>
      {children}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {description ? (
        <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </header>
  );
}
