import Section from "./Section";
import { projects } from "@/lib/data";

export default function Projects() {
  const featured = projects.filter((p) => p.highlight);
  const others = projects.filter((p) => !p.highlight);

  return (
    <Section id="projects" label="03" title="Selected projects">
      <div className="grid md:grid-cols-3 gap-5">
        {featured.map((p, i) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="group relative rounded-2xl overflow-hidden bg-surface/60 border border-line hover:border-accent transition flex flex-col shine"
          >
            {/* gradient header strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-accent3 via-accent to-accent2 opacity-60 group-hover:opacity-100 transition" />
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-xl tracking-tight text-text group-hover:gradient-text transition">
                  {p.name}
                </h3>
                {p.stars && (
                  <span className="font-mono text-xs text-gold whitespace-nowrap">
                    ★ {p.stars}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted leading-relaxed flex-1">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-ink/60 border border-line text-muted">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 font-mono text-xs text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                view repo →
              </div>
            </div>
          </a>
        ))}
      </div>

      {others.length > 0 && (
        <>
          <h3 className="font-mono text-xs text-accent2 mt-14 mb-4 tracking-widest">
            ▸ MORE FROM THE LAB
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {others.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-ink/40 px-4 py-3 hover:border-accent transition"
              >
                <div className="font-medium text-sm">
                  {p.name} <span className="text-muted">↗</span>
                </div>
                <div className="text-xs text-muted mt-1 leading-relaxed">{p.blurb}</div>
              </a>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
