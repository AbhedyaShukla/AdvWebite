interface PracticeAreaCardProps {
  title: string;
  icon: string;
  description: string;
}

export default function PracticeAreaCard({
  title,
  icon,
  description,
}: PracticeAreaCardProps) {
  return (
    <div className="card group">
      <div className="flex items-start space-x-4">
        <span className="text-3xl flex-shrink-0" role="img" aria-label={title}>
          {icon}
        </span>
        <div>
          <h3 className="font-serif font-semibold text-navy-800 text-lg mb-2 group-hover:text-navy-600 transition-colors">
            {title}
          </h3>
          <p className="text-charcoal-600 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
