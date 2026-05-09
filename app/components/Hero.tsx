import { about } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon, EmailIcon } from "./Icons";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl text-center space-y-6">
        <p className="font-mono text-accent text-sm tracking-wider uppercase opacity-0 animate-fade-up [animation-delay:0.1s]">
          {about.location}
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight opacity-0 animate-fade-up [animation-delay:0.25s]">
          {about.name}
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary opacity-0 animate-fade-up [animation-delay:0.4s]">
          {about.tagline}
        </p>
        <p className="text-text-muted font-mono text-sm opacity-0 animate-fade-up [animation-delay:0.55s]">
          {about.title} · Shopify
        </p>
        <div className="flex items-center justify-center gap-6 pt-4 opacity-0 animate-fade-up [animation-delay:0.7s]">
          <a href={about.socials.github} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-accent transition-colors" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={about.socials.linkedin} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-accent transition-colors" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${about.socials.email}`} className="text-text-secondary hover:text-accent transition-colors" aria-label="Email">
            <EmailIcon />
          </a>
        </div>
        <div className="pt-12 opacity-0 animate-fade-up [animation-delay:0.9s]">
          <a href="#about" className="inline-block text-text-muted hover:text-accent transition-colors animate-float" aria-label="Scroll down">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
