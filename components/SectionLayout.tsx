interface SectionLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function SectionLayout({
  title,
  subtitle,
  children,
  className = "",
  id,
}: SectionLayoutProps) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      <div className="section-container">
        <div className="mb-10">
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
          <div className="section-divider" />
        </div>
        {children}
      </div>
    </section>
  );
}
