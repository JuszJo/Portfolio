"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const buttonClass =
  "cursor-pointer rounded-full border border-white/20 p-2 text-white hover:border-secondary hover:text-secondary";

export default function Slider({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  function updateButtons() {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }

  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [children]);

  function slide(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (track.clientWidth + 16), behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateButtons}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {(!atStart || !atEnd) && (
        <div className="mt-6 flex justify-end gap-2">
          {!atStart && (
            <button type="button" onClick={() => slide(-1)} aria-label={`Previous ${label}`} className={buttonClass}>
              <ChevronLeft size={20} />
            </button>
          )}
          {!atEnd && (
            <button type="button" onClick={() => slide(1)} aria-label={`Next ${label}`} className={buttonClass}>
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}