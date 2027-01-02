import Link from "next/link";
import type { ReactNode } from "react";

export default function Card({ href, external, image, title, description, meta, mono, className = "" }: {
  href: string;
  external?: boolean;
  image: ReactNode;
  title: string;
  description: string;
  meta: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group relative flex aspect-4/3 items-end overflow-hidden rounded-lg bg-white/5 p-4 ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-300 motion-safe:group-hover:scale-105">{image}</div>
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/70 via-40% to-transparent" />
      <div className="relative">
        <h3 className="line-clamp-2 text-lg font-medium text-text-opacity">{title}</h3>
        <p className="line-clamp-2 pt-1 text-sm text-text-opacity-2">{description}</p>
        {/* <p className={`pt-2 text-xs text-text-opacity-2 ${mono ? "font-mono" : ""}`}>{meta}</p> */}
      </div>
      <span className="absolute inset-0 rounded-lg ring-2 ring-inset ring-secondary opacity-0 group-focus-visible:opacity-100" />
    </Link>
  );
}
