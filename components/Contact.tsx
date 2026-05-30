import Section from "./Section";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <Section id="contact" label="04" title="Get in touch">
      <div className="grid md:grid-cols-[1fr_220px] gap-10 items-center">
        <div className="max-w-2xl">
          <p className="text-muted leading-relaxed text-lg">
            Open to collabs on{" "}
            <span className="text-text">AI infra</span>,{" "}
            <span className="text-text">LLM systems</span>, or anything at the intersection of
            agents and on-chain payments.
          </p>
          <p className="font-mono text-sm text-accent mt-4 caret">
            $ wave hi
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.socials.email && (
              <a
                href={`mailto:${profile.socials.email}`}
                className="rounded-full px-5 py-2.5 text-sm font-medium bg-accent text-ink hover:bg-accent3 transition shadow-violet"
              >
                Email me →
              </a>
            )}
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-5 py-2.5 text-sm font-medium border border-line hover:border-accent text-muted hover:text-text transition"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.socials.x}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-5 py-2.5 text-sm font-medium border border-line hover:border-accent text-muted hover:text-text transition"
            >
              X / Twitter ↗
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-5 py-2.5 text-sm font-medium border border-line hover:border-accent text-muted hover:text-text transition"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="relative justify-self-center md:justify-self-end w-40 h-40">
          <div className="absolute inset-2 rounded-full opacity-50 blur-2xl bg-gradient-to-tr from-accent3 to-accent2" />
          <img
            src="/avatar.png"
            alt="avatar"
            className="relative w-full h-full object-contain drop-shadow-[0_0_20px_rgba(167,139,250,0.5)]"
          />
        </div>
      </div>

      <footer className="mt-24 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-muted tracking-wide">
        <span>© 2026 {profile.handle} — <span className="text-muted/60">is this the real life?</span></span>
        <span>built with Next.js + Tailwind · deployed on Vercel</span>
      </footer>
    </Section>
  );
}
