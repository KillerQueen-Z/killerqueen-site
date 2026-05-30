export default function Nav() {
  const links = [
    { href: "#about", label: "01 / about" },
    { href: "#work", label: "02 / work" },
    { href: "#projects", label: "03 / projects" },
    { href: "#contact", label: "04 / contact" },
  ];
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-ink/50 border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <img
            src="/avatar.png"
            alt="KQ"
            className="w-9 h-9 object-contain drop-shadow-[0_0_8px_rgba(167,139,250,0.6)]"
          />
          <span className="font-display text-base tracking-[0.18em] text-text group-hover:text-accent transition">
            KILLERQUEEN
          </span>
        </a>
        <ul className="hidden sm:flex gap-6 text-xs font-mono">
          {links.map((l) => (
            <li key={l.href}>
              <a className="text-muted hover:text-accent transition-colors" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
