"use client";
import React from "react";
import { AuroraBackground } from "../ui/Aurora";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";
import MagicButton from "../ui/MagicButton";

function HeroAurora() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4"
      >
        <div className="flex justify-center relative my-20 z-10">
          <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
            <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
              Welcome to my site
            </p>

            <TextGenerateEffect
              words="Innovation is My Passion"
              className="text-center text-[40px] md:text-5xl lg:text-6xl"
            />

            <p className="text-center dark:text-white md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
              Hi! I&apos;m Juan, a Creative Front End Developer based in
              Indonesia.
            </p>

            <a href="#about">
              <MagicButton title="Show my work" position="right" />
            </a>
          </div>
        </div>
      </motion.div>
    </AuroraBackground>
  );
}

export default HeroAurora;
