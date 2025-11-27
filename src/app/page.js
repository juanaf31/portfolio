"use client";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import { TechStack } from "./components/sections/TechStack";
import Testimonials from "./components/sections/Testimonials";
import Contact from "./components/sections/Contact";
import { FloatingNav } from "./components/ui/FloatingNav";

export default function Home() {
  const navItems = [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#projects" },
    { name: "Testimonials", link: "#testimonials" },
    { name: "Contact", link: "#contact" },
  ];
  return (
    <div className="dark">
      <FloatingNav navItems={navItems} />
      <div className="min-h-screen" id="about">
        <Hero />
      </div>
      <div className="min-h-screen mb-40">
        <TechStack />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <Testimonials />
      <Contact />
    </div>
  );
}
