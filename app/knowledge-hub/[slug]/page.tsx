import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const article = await getArticleBySlug(slug);
    return {
      title: article.title,
      description: article.excerpt,
    };
  } catch {
    return { title: "Article Not Found" };
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let article;
  try {
    article = await getArticleBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <Link
            href="/knowledge-hub"
            className="text-navy-600 hover:text-navy-800 text-sm mb-4 inline-block"
          >
            ← Back to Knowledge Hub
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-xs font-medium text-navy-600 bg-navy-100 px-3 py-1 rounded">
              {article.category}
            </span>
            <span className="text-charcoal-400 text-sm">{article.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mb-4">
            {article.title}
          </h1>
          {article.author && (
            <p className="text-charcoal-500">By {article.author}</p>
          )}
          <div className="section-divider" />
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div
              className="prose-article"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
