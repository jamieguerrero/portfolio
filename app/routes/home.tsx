import type { Route } from "./+types/home";
import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Work } from "../components/Work";
import { Projects } from "../components/Projects";
import { Hobbies } from "../components/Hobbies";
import { Contact } from "../components/Contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Jamie Guerrero — Senior Frontend Developer" },
    { name: "description", content: "Jamie Guerrero — Senior Frontend Developer at Shopify. Creative technologist, jazz guitarist, dragonboat racer." },
  ];
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Hobbies />
        <Contact />
      </main>
    </>
  );
}
