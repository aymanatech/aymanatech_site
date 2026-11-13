import { articles as fallbackArticles, type Article } from "@/lib/articles";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";

const articleQuery = `*[_type == "article" && defined(slug.current)] | order(date desc) {
  "slug": slug.current,
  kind,
  title,
  metaDescription,
  tag,
  excerpt,
  "date": coalesce(publishedAt, _updatedAt),
  readTime,
  author,
  sections[]{ heading, paragraphs, list }
}`;

async function querySanity<T>(query: string): Promise<T | null> {
  if (!projectId) return null;

  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set("query", query);

  try {
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const payload = (await response.json()) as { result?: T };
    return payload.result ?? null;
  } catch {
    // Keep the site available if Sanity is temporarily unreachable.
    return null;
  }
}

/** Published articles from Sanity, falling back to the bundled content until configured. */
export async function getArticles(): Promise<Article[]> {
  const result = await querySanity<Article[]>(articleQuery);
  return result?.length ? result : fallbackArticles;
}

export async function getArticlesByKind(kind: Article["kind"]): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.kind === kind);
}

export async function getArticleBySlug(kind: Article["kind"], slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.kind === kind && article.slug === slug);
}
