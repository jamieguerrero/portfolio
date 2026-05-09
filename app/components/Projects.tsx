import { projects } from "../data/portfolio";

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Projects</h2>
        <p className="text-text-secondary text-lg mb-12">Things I've built for fun, learning, and utility.</p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.slug} className="bg-surface-1/60 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden group hover:border-accent/20 transition-colors duration-300">
              <div className="aspect-video bg-surface-2 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm font-mono">
                  {project.slug}
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{project.blurb}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="inline-block px-3 py-1 text-[11px] font-mono rounded-full bg-accent/10 text-accent-light border border-accent/20">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.links.length > 0 && (
                  <div className="flex gap-4 pt-2">
                    {project.links.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="text-sm text-accent hover:text-accent-light transition-colors font-mono">
                        {link.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
