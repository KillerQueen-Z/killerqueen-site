import Section from "./Section";
import { about, now, skills } from "@/lib/data";

export default function About() {
  return (
    <Section id="about" label="01" title="About">
      <div className="grid md:grid-cols-5 gap-10">
        {/* LEFT: prose + now list */}
        <div className="md:col-span-3 space-y-5 text-muted leading-relaxed text-[15px]">
          {/* floating avatar — transparent blend */}
          <div className="float-right ml-5 mb-2 hidden sm:block relative w-32 h-32">
            <div className="absolute inset-2 rounded-full blur-2xl opacity-50 bg-gradient-to-tr from-accent3 to-accent2" />
            <img
              src="/avatar.png"
              alt="avatar"
              className="relative w-full h-full object-contain drop-shadow-[0_0_16px_rgba(167,139,250,0.5)]"
            />
          </div>
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {/* /now list */}
          <div className="clear-both pt-6">
            <div className="font-mono text-xs text-accent2 tracking-widest mb-3">
              ▸ /now
            </div>
            <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-2 text-sm">
              {now.map((n) => (
                <div key={n.label} className="contents">
                  <dt className="font-mono text-xs text-muted/70 uppercase tracking-wider pt-0.5">
                    {n.label}
                  </dt>
                  <dd className="text-text">{n.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* RIGHT: terminal-style stack chips */}
        <div className="md:col-span-2 rounded-2xl bg-surface/60 border border-line p-5 font-mono text-xs backdrop-blur h-fit sticky top-24">
          <div className="flex items-center gap-1.5 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-muted text-[10px]">~/stack.json</span>
          </div>
          <div className="space-y-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <div className="text-accent2 mb-1.5">
                  <span className="text-muted">"</span>
                  {group}
                  <span className="text-muted">":</span>
                  <span className="text-muted"> [</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pl-4 pb-1">
                  {items.map((s) => (
                    <span key={s} className="chip text-[11px] px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="text-muted">],</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
