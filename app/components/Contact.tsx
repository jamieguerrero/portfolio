import { about } from "../data/portfolio";
import { EmailIcon } from "./Icons";

export function Contact() {
  return (
    <>
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Let's Connect</h2>
          <p className="text-text-secondary leading-relaxed">
            Want to collaborate, chat about jazz guitar, dragonboat strategy, or creative coding? I'd love to hear from you.
          </p>
          <div className="flex items-center justify-center gap-6 pt-4">
            <a
              href={`mailto:${about.socials.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dim text-white rounded-xl font-medium transition-colors duration-200"
            >
              <EmailIcon className="w-5 h-5" />
              Say Hello
            </a>
            <a
              href={about.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-surface-1/60 backdrop-blur-md border border-white/5 hover:border-accent/30 rounded-xl font-medium text-text-secondary hover:text-text-primary transition-all duration-200"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <p className="font-mono">© {new Date().getFullYear()} Jamie Guerrero</p>
          <p>Built with React Router, React, and Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
