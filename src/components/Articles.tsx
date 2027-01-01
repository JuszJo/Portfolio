import ArticleSlider, { type Article } from "./ArticleSlider";
import Section from "./ui/Section";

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
    <Section id="articles-section" title="Writing" link={{ href: "https://blog.juwok.com", label: "All articles" }}>
      <ArticleSlider articles={articles} />
    </Section>
  );
}