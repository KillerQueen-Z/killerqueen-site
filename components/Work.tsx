import Section from "./Section";
import { experience } from "@/lib/data";

export default function Work() {
  return (
    <Section id="work" label="02" title="Where I've worked">
      <ol className="relative border-l-2 border-line ml-3 space-y-12 pl-8">
        {experience.map((job, i) => (
          <li key={i} className="relative group">
            {/* timeline dot */}
            <span className="absolute -left-[2.45rem] top-1.5 w-4 h-4 rounded-full bg-ink border-2 border-accent shadow-violet group-hover:bg-accent transition" />
            <div className="rounded-xl bg-surface/40 border border-line p-5 hover:border-accent/50 transition backdrop-blur shine">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold text-text">{job.role}</h3>
                <span className="text-accent font-mono text-sm">
                  @{" "}
                  {job.orgUrl ? (
                    <a href={job.orgUrl} target="_blank" rel="noreferrer" className="hover:underline">
                      {job.org}
                    </a>
                  ) : (
                    job.org
                  )}
                </span>
              </div>
              <p className="font-mono text-[11px] text-muted mt-1 tracking-wide">
                {[job.period, job.type, job.location].filter(Boolean).join(" · ")}
              </p>
              <ul className="mt-3 space-y-2 text-muted text-[15px]">
                {job.bullets.map((b, j) => (
                  <li key={j} className="leading-relaxed flex gap-2">
                    <span className="text-accent select-none">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {job.tags && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <span key={t} className="chip text-[10px] font-mono px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
