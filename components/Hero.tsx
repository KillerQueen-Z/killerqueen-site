import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-28 scanlines overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* terminal-style boot line */}
        <div className="font-mono text-xs sm:text-sm text-muted mb-8 reveal">
          <span className="text-accent2">▸</span>{" "}
          <span className="text-accent">$</span>{" "}
          whoami
          <span className="caret" />
        </div>

        <div className="grid md:grid-cols-[1fr_320px] gap-12 items-center">
          {/* LEFT: huge name + intro */}
          <div>
            <p className="font-mono text-xs text-accent2 mb-3 tracking-widest reveal">
              [ &nbsp;NOW PLAYING:&nbsp; bohemian_rhapsody.mp3&nbsp; ]
            </p>
            <h1
              className="font-display text-6xl sm:text-8xl lg:text-9xl leading-[0.9] tracking-tight glitch gradient-text reveal"
              data-text="KILLER QUEEN"
              style={{ animationDelay: "0.15s" }}
            >
              KILLER<br />QUEEN
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-mono text-muted reveal" style={{ animationDelay: "0.25s" }}>
              <span className="text-text">@KillerQueen-Z</span>
              <span>·</span>
              <span>Andy Chen</span>
              <span>·</span>
              <span>📍 Los Angeles</span>
            </div>

            <p className="mt-8 text-base sm:text-lg max-w-2xl leading-relaxed text-muted reveal" style={{ animationDelay: "0.35s" }}>
              Electrical Engineering M.S. <span className="text-text">@ USC</span>.
              I work at the intersection of
              <span className="text-accent"> machine learning</span>,
              <span className="text-accent2"> NLP</span>, and
              <span className="text-accent3"> distributed systems</span> —
              building intelligent systems that scale and figuring out how
              language models can talk to the real world without falling apart.
            </p>
            <p className="mt-3 text-base sm:text-lg max-w-2xl leading-relaxed text-muted reveal" style={{ animationDelay: "0.45s" }}>
              When the IDE is closed: Queen fan, gamer, anime-loving caffeine engine.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 reveal" style={{ animationDelay: "0.55s" }}>
              <a
                href="#projects"
                className="group rounded-full px-5 py-2.5 text-sm font-medium bg-accent text-ink hover:bg-accent3 transition shadow-violet"
              >
                See what I'm building
                <span className="inline-block ml-1 group-hover:translate-x-1 transition">→</span>
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full px-5 py-2.5 text-sm font-medium border border-line hover:border-accent text-muted hover:text-text transition"
              >
                GitHub ↗
              </a>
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
                X ↗
              </a>
            </div>
          </div>

          {/* RIGHT: avatar with blend-mode transparent treatment */}
          <div className="relative justify-self-center md:justify-self-end reveal" style={{ animationDelay: "0.2s" }}>
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* underlying glow halo */}
              <div className="absolute inset-4 rounded-full opacity-60 blur-3xl bg-gradient-to-tr from-accent3 via-accent to-accent2 animate-pulse" />
              {/* avatar — no clip, mix-blend-mode lighten removes dark bg */}
              <img
                src="/avatar.png"
                alt="KillerQueen avatar"
                className="relative w-full h-full object-contain drop-shadow-[0_0_30px_rgba(167,139,250,0.6)]"
              />
              {/* corner badge */}
              <div className="absolute -bottom-1 right-4 px-3 py-1 rounded-full bg-ink/80 backdrop-blur border border-accent text-[10px] font-mono text-accent tracking-widest shadow-violet">
                ● ONLINE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
