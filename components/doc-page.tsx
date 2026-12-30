import Link from "next/link";
import type { ReactNode } from "react";

import { PageIntro, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

type Action = { href: string; label: string };

/** Long-form page with a table of contents: the guide, terms and privacy pages. */
export default function DocPage({
  eyebrow,
  title,
  description,
  meta,
  tocLabel,
  sections,
  sidebarAction,
  note,
  actions,
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  meta?: string;
  tocLabel: string;
  sections: { id: string; title: string; content: ReactNode }[];
  sidebarAction: Action;
  note: { title: string; text: string };
  actions: Action[];
  /** Shown above the first section. */
  children?: ReactNode;
}) {
  return (
    <PageShell>
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      {meta ? <p className="mt-4 text-sm text-muted-foreground">{meta}</p> : null}

      <div className="mt-12 grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label={tocLabel} className="sticky top-28">
            <p className="text-sm font-medium">{tocLabel}</p>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="hover:text-foreground">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6">
              <Link href={sidebarAction.href}>{sidebarAction.label}</Link>
            </Button>
          </nav>
        </aside>

        <div className="max-w-3xl">
          {children}
          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-zinc-300">{section.content}</div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-amber-300/25 bg-amber-300/5 p-5 sm:p-6">
            <h2 className="font-semibold">{note.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{note.text}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map((action, index) => (
              <Button key={action.href} asChild variant={index === 0 ? "default" : "outline"}>
                <Link href={action.href}>{action.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export function sectionId(title: string, index: number) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug || `section-${index + 1}`;
}
