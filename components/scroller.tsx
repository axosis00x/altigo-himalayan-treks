"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

/** A swipeable row of cards with previous and next buttons. */
export default function Scroller({
  children,
  previousLabel,
  nextLabel,
}: {
  children: ReactNode;
  previousLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const update = () =>
      setEdges({
        start: element.scrollLeft < 8,
        end: element.scrollLeft > element.scrollWidth - element.clientWidth - 8,
      });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const element = track.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    element.scrollBy({ left: direction * (card.clientWidth + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] *:w-[85%] *:shrink-0 *:snap-start sm:*:w-[calc((100%-1.25rem)/2)] xl:*:w-[calc((100%-2.5rem)/3)]"
      >
        {children}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => move(-1)}
          disabled={edges.start}
          aria-label={previousLabel}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => move(1)}
          disabled={edges.end}
          aria-label={nextLabel}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
