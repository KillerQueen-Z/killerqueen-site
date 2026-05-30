const items = [
  "Machine Learning", "PyTorch", "NLP", "Distributed Systems",
  "TypeScript", "Python", "Transformers", "LLMs",
  "Next.js", "Research", "C++", "CUDA",
  "Fine-tuning", "Agents", "Inference", "Linux",
];

export default function Marquee() {
  const all = [...items, ...items];
  return (
    <div className="relative py-6 border-y border-line bg-surface/30 marquee">
      <div className="marquee-track">
        {all.map((s, i) => (
          <span
            key={i}
            className="font-display text-3xl sm:text-4xl tracking-tight text-muted whitespace-nowrap flex items-center gap-12"
          >
            {s}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
