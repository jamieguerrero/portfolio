import { about } from "../data/portfolio";

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">About</h2>
        <p className="text-text-secondary text-lg mb-12">The short version.</p>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div className="flex justify-center md:justify-start">
            <div className="w-48 h-48 rounded-2xl bg-surface-2 border border-white/5 flex items-center justify-center text-6xl">
              👋
            </div>
          </div>
          <div className="space-y-4">
            {about.bio.map((paragraph, i) => (
              <p key={i} className="text-text-secondary leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
