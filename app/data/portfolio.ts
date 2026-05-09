export interface Project {
  slug: string;
  title: string;
  blurb: string;
  image: string;
  tags: string[];
  links: { label: string; url: string }[];
}

export interface WorkEntry {
  company: string;
  role: string;
  period: string;
  blurb: string;
  highlights: string[];
  tags: string[];
}

export interface Hobby {
  emoji: string;
  title: string;
  description: string;
}

export const work: WorkEntry[] = [
  {
    company: "Shopify",
    role: "Senior Frontend Developer (L6)",
    period: "2021 – Present",
    blurb:
      "Building merchant-facing checkout customization tools used by millions of stores. Shipped branding editor, native custom fields, and orphaned extension recovery. Previously worked on the Partners platform, App Overview, and developer tooling.",
    highlights: [
      "Checkout Editor — branding settings, form state architecture, extension activation lifecycle",
      "Native Custom Fields — tech design for Editions.dev July 2026, replacing checkout extension apps",
      "Orphaned Extension Activations — diagnosed and fixed a class of 500 errors locking merchants out of the editor",
      "App Inner Loop — added app modules, registry patterns, emoji support in app names, rate limiting",
      "Partners Platform — consolidated reporting pages, migrated React pages to partners-web-platform",
      "Unite talk, mentor program, pair programming advocacy event",
    ],
    tags: ["React", "TypeScript", "GraphQL", "Ruby", "Rails", "Polaris", "Checkout Extensibility"],
  },
  {
    company: "BookJane",
    role: "Frontend Team Lead",
    period: "2019 – 2021",
    blurb:
      "Led a 5-person frontend team at a healthcare staffing startup (like Uber for nurses). Built the product from prototype to Series A, launched the Agency product that drove 70% of revenue, then led a full TypeScript/GraphQL rebuild.",
    highlights: [
      "Built and launched the Agency product from scratch — still drives 70% of revenue",
      "Grew team from 1 (me) to 5 developers + managed contractors",
      "Led full TypeScript + GraphQL/Apollo rebuild of the platform",
      "Established design library, CI/CD pipeline, component-driven dev with Storybook + Chromatic",
      "Promoted from developer to Team Lead",
    ],
    tags: ["React", "TypeScript", "GraphQL", "Apollo", "Styled Components", "Storybook", "CircleCI", "AWS"],
  },
  {
    company: "Canadian Tire",
    role: "Full Stack Developer",
    period: "2017 – 2019",
    blurb:
      "Worked on Big Data team building React + Django apps with MongoDB. Learned agile at scale, microservice architecture, and had great mentors who pushed me toward React and functional programming.",
    highlights: [
      "Full-stack development with React, Django, MongoDB",
      "Microservice architecture on the Big Data team",
      "Google Cloud Sprint participant",
    ],
    tags: ["React", "Django", "Python", "MongoDB", "Microservices"],
  },
  {
    company: "Freelance",
    role: "Web Developer & Designer",
    period: "2016 – 2019",
    blurb:
      "Built Shopify stores, Gatsby/JAMstack sites, and WordPress sites for small businesses — clothing labels, artists, videographers, and more. End-to-end from design to deployment.",
    highlights: [
      "Shopify theme development (Liquid, custom storefronts)",
      "JAMstack sites with Gatsby",
      "WordPress custom themes (PHP)",
      "Branding and UI/UX design",
    ],
    tags: ["Shopify", "Gatsby", "WordPress", "PHP", "Liquid", "Design"],
  },
];

export const projects: Project[] = [
  {
    slug: "dragonboat-manager",
    title: "Dragonboat Team Manager",
    blurb:
      "A team management app for dragonboat racing. Manage rosters, weight-balanced seating charts (10 rows × 2 sides + drummer + steerer), and share lineups. Google SSO, Remix, PostgreSQL.",
    image: "/projects/dragonboat.png",
    tags: ["Remix", "TypeScript", "PostgreSQL", "OAuth", "Dragonboat"],
    links: [],
  },
  {
    slug: "lumilipad",
    title: "Lumilipad",
    blurb:
      'CLI tool to scaffold and deploy static sites to Netlify in one command. "Lumilipad" is Tagalog for "flying." Handles GitHub repo creation, Netlify deploys, custom subdomains, and SSR apps.',
    image: "/projects/lumilipad.png",
    tags: ["Node.js", "CLI", "Netlify", "DevEx"],
    links: [
      { label: "GitHub", url: "https://github.com/jamieguerrero/lumilipad" },
      { label: "npm", url: "https://www.npmjs.com/package/@jamieguerrero/lumilipad" },
    ],
  },
];

export const hobbies: Hobby[] = [
  {
    emoji: "🎸",
    title: "Music",
    description:
      "Jazz guitar, piano, and production. Pentatonic scales, ii-V-I progressions, Joe Pass arpeggios, Ableton looping, and the OP-1.",
  },
  {
    emoji: "🐉",
    title: "Dragonboat Racing",
    description:
      "Competitive paddler and team organizer. Building tools for roster management and weight-balanced seating charts.",
  },
  {
    emoji: "📚",
    title: "Reading",
    description:
      "Sci-fi (Three-Body Problem, Name of the Wind), behavioral economics (Black Swan, Thinking Fast and Slow), design books, and Filipino culture.",
  },
];

export const about = {
  name: "Jamie Guerrero",
  title: "Senior Frontend Developer",
  location: "Montreal, QC",
  tagline: "Creative technologist who bridges code, design, and human connection.",
  bio: [
    "I'm a senior frontend developer at Shopify building checkout customization tools used by millions of merchants. Before that, I led a frontend team at BookJane (healthcare staffing startup) from prototype to Series A.",
    "I'm a lifelong learner and natural teacher — whether it's giving Unite talks, mentoring junior devs, or breaking down complex architecture into clear design docs. I believe in leaving things better than I found them.",
    "Outside of code, I'm a jazz guitarist, dragonboat racer, and voracious reader. All of my interests inform my work and help me connect with people.",
  ],
  socials: {
    github: "https://github.com/jamieguerrero",
    linkedin: "https://linkedin.com/in/jamieguerrero",
    email: "jamie@guerrero.dev",
  },
};
