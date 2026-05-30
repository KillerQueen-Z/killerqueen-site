export default function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-24 border-t border-line relative">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-baseline gap-4 mb-12">
          <span className="font-mono text-xs text-accent tracking-widest">
            {label}
          </span>
          <span className="font-mono text-xs text-line">/</span>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight gradient-text">
            {title}
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-line via-line/40 to-transparent" />
        </div>
        {children}
      </div>
    </section>
  );
}
