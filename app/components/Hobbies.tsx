import { hobbies } from "../data/portfolio";

export function Hobbies() {
  return (
    <section id="hobbies" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Beyond Code</h2>
        <p className="text-text-secondary text-lg mb-12">All of my interests inform my work.</p>

        <div className="grid sm:grid-cols-3 gap-4">
          {hobbies.map((hobby) => (
            <div key={hobby.title} className="bg-surface-1/60 backdrop-blur-md border border-white/5 rounded-2xl p-5 space-y-2 hover:border-accent/20 transition-colors duration-300 group">
              <span className="text-3xl block group-hover:animate-float">{hobby.emoji}</span>
              <h3 className="font-semibold text-sm">{hobby.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
