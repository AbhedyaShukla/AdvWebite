import Link from "next/link";

interface ArticleCardProps {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  author: string;
}

export default function ArticleCard({
  slug,
  title,
  date,
  category,
  excerpt,
  author,
}: ArticleCardProps) {
  return (
    <Link href={`/knowledge-hub/${slug}`} className="block">
      <article className="card group h-full">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xs font-medium text-navy-600 bg-navy-50 px-2 py-1 rounded">
            {category}
          </span>
          <span className="text-xs text-charcoal-400">{date}</span>
        </div>
        <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2 group-hover:text-navy-600 transition-colors">
          {title}
        </h3>
        <p className="text-charcoal-600 text-sm leading-relaxed line-clamp-3">
          {excerpt}
        </p>
        {author && (
          <p className="text-charcoal-400 text-xs mt-3">By {author}</p>
        )}
      </article>
    </Link>
  );
}
