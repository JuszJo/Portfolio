import ArticleSlider, { type Article } from "./ArticleSlider";

async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch("https://blog.juwok.com/api/posts", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function Articles() {
  const articles = await getArticles();
  if (articles.length === 0) return null;

  return (
    <section id="articles-section" className="bg-primary">
      <div className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px] pb-[6rem]">
        <h2 className="text-center pt-[3rem] text-white font-medium tracking-tight text-[1.5em] leading-[normal]">
          Things I&apos;ve Written
        </h2>

        <ArticleSlider articles={articles} />

        <div className="mt-[2rem] text-center">
          <a
            href="https://blog.juwok.com"
            target="_blank"
            rel="noreferrer"
            className="text-lg text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            All articles
          </a>
        </div>
      </div>
    </section>
  );
}