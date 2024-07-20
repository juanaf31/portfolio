"use client";
import Hero from "./components/sections/Hero";
import HeroAurora from "./components/sections/HeroAurora";
import Projects from "./components/sections/Projects";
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
      <Hero />
      <div className="h-screen">Tes</div>
      <Projects />
      <HeroAurora />
    </div>
  );
}
