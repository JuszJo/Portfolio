import type { ReactNode } from "react";

export const container = "mx-auto w-[90%] xl:w-[75%]  max-w-325";

export default function Section({ id, title, link, children }: {
  id: string;
  title: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <div className={`${container} border-t border-white/10 py-16 md:py-16`}>
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
          {link && (
            <a href={link.href} target="_blank" rel="noreferrer" className="shrink-0 text-text-opacity underline decoration-secondary underline-offset-4 hover:text-white">
              {link.label}
            </a>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
