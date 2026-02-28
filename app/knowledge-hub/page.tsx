import type { Metadata } from "next";
import SectionLayout from "@/components/SectionLayout";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Legal insights, articles, publications, and updates on law and jurisprudence.",
};

export default function KnowledgeHubPage() {
  const articles = getAllArticles();

  return (
    <>
      <section className="bg-navy-50 section-padding">
        <div className="section-container">
          <h1 className="text-4xl font-serif font-bold text-navy-800 mb-4">
            Knowledge Hub
          </h1>
          <p className="text-charcoal-500 text-lg">
            Legal insights, articles, and publications
          </p>
          <div className="section-divider" />
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-8 border-b border-charcoal-100">
        <div className="section-container">
          <div className="flex flex-wrap gap-3">
            {[
              "All",
              "Legal Insights",
              "Articles",
              "Publications",
              "Legal Updates",
            ].map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 text-sm rounded-full border border-charcoal-200 text-charcoal-600 hover:bg-navy-50 hover:text-navy-700 hover:border-navy-200 transition-colors cursor-pointer"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <SectionLayout
        title="Recent Publications"
        subtitle="Educational content on legal topics and developments"
      >
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                slug={article.slug}
                title={article.title}
                date={article.date}
                category={article.category}
                excerpt={article.excerpt}
                author={article.author}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-charcoal-50 rounded-lg">
            <p className="text-charcoal-500 text-lg mb-2">
              Publications will be added here.
            </p>
            <p className="text-charcoal-400 text-sm">
              Articles are authored in Markdown and rendered automatically.
            </p>
          </div>
        )}
      </SectionLayout>
    </>
  );
}
