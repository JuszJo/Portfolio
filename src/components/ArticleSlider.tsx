"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Article = {
  title: string;
  description: string;
  publishedAt: string;
  image: string | null;
  imageAlt: string;
  url: string;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
}

// const buttonClass =
//   "border border-white/15 p-2 text-text-opacity transition-colors hover:border-secondary hover:text-white disabled:pointer-events-none disabled:opacity-30 cursor-pointer";

const buttonClass = "absolute top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:border-secondary hover:bg-secondary cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary";

const blurClass = "absolute inset-0 backdrop-blur-[3px]";

export default function ArticleSlider({ articles }: { articles: Article[] }) {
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
  }, [articles]);

  function slide(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * (track.clientWidth + 16), behavior: "smooth" });
  }

  return (
    <div className="relative mt-[3rem]">
      <div
        ref={trackRef}
        onScroll={updateButtons}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {articles.map((article) => (
          <a
            key={article.url}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="group relative flex h-64 shrink-0 basis-full snap-start items-end overflow-hidden rounded-md p-4 min-[700px]:basis-[calc((100%-1rem)/2)] min-[1100px]:basis-[calc((100%-2rem)/3)]"
          >
            <div className="absolute inset-0 bg-gray-800 transition-transform duration-300 ease-in-out group-hover:scale-105">
              {article.image && (
                <Image src={article.image} alt={article.imageAlt} fill unoptimized className="object-cover" />
              )}
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/90 to-transparent" />

            <div className="relative">
              <h3 className="text-xl font-medium text-[hsl(0,0%,90%)]">{article.title}</h3>
              <p className="pt-1 text-sm text-white/70">{article.description}</p>
              <span className="text-xs text-white/70">{formatDate(article.publishedAt)}</span>
            </div>
          </a>
        ))}
      </div>

      {!atStart && (
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 max-[700px]:w-12">
          <div className={`${blurClass} [mask-image:linear-gradient(to_right,black,transparent)]`} />
          <div className="absolute inset-0 bg-linear-to-r from-tertiary to-transparent" />
          <button type="button" onClick={() => slide(-1)} aria-label="Previous articles" className={`${buttonClass} pointer-events-auto left-1`}>
            <ChevronLeft size={20} />
          </button>
        </div>
      )}

      {!atEnd && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 max-[700px]:w-12">
          <div className={`${blurClass} [mask-image:linear-gradient(to_left,black,transparent)]`} />
          <div className="absolute inset-0 bg-linear-to-l from-tertiary to-transparent" />
          <button type="button" onClick={() => slide(1)} aria-label="Next articles" className={`${buttonClass} pointer-events-auto right-1`}>
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}