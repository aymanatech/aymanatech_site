import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticlesByKind, getArticleBySlug } from "@/lib/sanity";
import { pageMetadata } from "@/lib/seo";
import { ArticleView } from "@/components/page/article-view";

type Props = { params: { slug: string } };

export const dynamicParams = true;
export async function generateStaticParams() {
  const articles = await getArticlesByKind("guide");
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticleBySlug("guide", params.slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.metaDescription,
    path: `/guides/${article.slug}`,
    type: "article",
    publishedTime: article.date,
  });
}

export default async function Page({ params }: Props) {
  const article = await getArticleBySlug("guide", params.slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
