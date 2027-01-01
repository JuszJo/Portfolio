import Image from "next/image";

export type Article = {
  title: string;
  description: string;
  publishedAt: string;
  image: string | null;
  imageAlt: string;
  url: string;
  tags?: (string | { title: string })[] | null;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ArticleSlider({ articles }: { articles: Article[] }) {
  return (
    <div className="flex flex-col">
      {articles.map((article) => (
        <a
          key={article.url}
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="group flex items-start gap-4 border-t border-white/10 py-6 sm:gap-8"
        >
          <div className="min-w-0 flex-1">
            <p className="text-sm text-text-opacity-2">{formatDate(article.publishedAt)}</p>
            <h3 className="mt-2 text-xl font-medium text-text-opacity decoration-secondary underline-offset-4 group-hover:underline">
              {article.title}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-[65ch] leading-relaxed text-text-opacity-2">
              {article.description}
            </p>
            {article.tags && article.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => {
                  const name = typeof tag === "string" ? tag : tag.title;
                  return (
                    <li key={name} className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-opacity-2">
                      {name}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          {article.image && (
            <div className="relative size-24 shrink-0 overflow-hidden rounded-lg sm:h-32 sm:w-48">
              <Image src={article.image} alt="" fill unoptimized className="object-cover" />
            </div>
          )}
        </a>
      ))}
    </div>
  );
}