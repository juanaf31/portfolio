"use client";
import React from "react";
import { AuroraBackground } from "../ui/Aurora";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";
import MagicButton from "../ui/MagicButton";
import { FormEmail } from "./FormEmail";

function HeroAurora() {
  return (
    <AuroraBackground className="pb-40">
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
        <div className="flex justify-center relative z-10">
          <FormEmail />
        </div>
      </motion.div>
    </AuroraBackground>
  );
}

export default HeroAurora;
