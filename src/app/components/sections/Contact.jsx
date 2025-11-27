"use client";
import React from "react";
import { FormEmail } from "./FormEmail";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";

function Contact() {
  return (
    <div className="min-h-screen px-4 py-20 flex flex-col items-center justify-center" id="contact">
      <div className="mb-12">
        <TextGenerateEffect
          words="Ready to start a project together?"
          className="text-center text-[40px] md:text-4xl lg:text-5xl"
          effectStartIdx={5}
        />
      </div>
      <p className="text-center text-slate-400 max-w-2xl mb-12">
        I&apos;m always interested in hearing about new projects and opportunities.
        Whether you have a question or just want to say hi, feel free to reach out!
      </p>
      <FormEmail />
    </div>
  );
}

export default Contact;
