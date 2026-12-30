"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** Sticky in-page navigation that highlights the section being read. */
export default function SectionTabs({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      // Only a thin band below the sticky bars counts as "being read".
      { rootMargin: "-25% 0px -70% 0px" },
    );
    document.querySelectorAll("[data-tab-section]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-16 z-[900] border-b border-white/10 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-5 sm:px-8">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={active === section.id ? "true" : undefined}
            className={cn(
              "-mb-px border-b-2 py-4 text-sm font-medium transition-colors",
              active === section.id
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
