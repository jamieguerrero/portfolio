import { work } from "../data/portfolio";

export function Work() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Work</h2>
        <p className="text-text-secondary text-lg mb-12">Where I've shipped things.</p>

        <div className="space-y-8">
          {work.map((entry) => (
            <div key={entry.company} className="bg-surface-1/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold">{entry.company}</h3>
                  <p className="text-text-secondary text-sm">{entry.role}</p>
                </div>
                <span className="font-mono text-sm text-text-muted">{entry.period}</span>
              </div>

              <p className="text-text-secondary leading-relaxed">{entry.blurb}</p>

              <ul className="space-y-1.5">
                {entry.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <span className="text-accent mt-1 shrink-0">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {entry.tags.map((tag) => (
                  <span key={tag} className="inline-block px-3 py-1 text-xs font-mono rounded-full bg-accent/10 text-accent-light border border-accent/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
