"use client";
import React from "react";
import { StickyScroll } from "../ui/StickyScrollReveal";
import { PinContainer } from "../ui/3DPin";
import Image from "next/image";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";

function Projects() {
  const content = [
    {
      title: "Superpath",
      description:
        "Superpath is a learning platform designed specifically for companies. It allows companies to create, share, and assign learning pathways for their employees. The platform aims to empowers organisations to unleash their people potential.",
      content: (
        <div className="w-full flex items-center">
          <PinContainer title="Superpath" href="https://www.superpath.io/">
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem] ">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                Superpath
              </h3>
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-superpath bg-white bg-no-repeat bg-center bg-contain"></div>
              <div className="flex mt-4 gap-2">
                {["js", "nuxtjs", "elementui"].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 border border-white/[0.2] rounded-full bg-black-100 p-1 flex justify-center items-center"
                  >
                    <img src={`/icons/${i}.svg`} alt="i" />
                  </div>
                ))}
              </div>
            </div>
          </PinContainer>
        </div>
      ),
    },
    {
      title: "Pepy",
      description:
        "Task management application designed to help individuals and teams organize their work efficiently. The app features a clean and intuitive interface that allows users to create, prioritize, and track tasks. With real-time collaboration and notifications, Pepy ensures everyone stays on the same page.",
      content: (
        <div className="w-full flex items-center">
          <PinContainer title="Pepy" href="https://softwareseni.pepy.app/">
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem] ">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                Pepy
              </h3>
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-pepy bg-white bg-no-repeat bg-center bg-contain"></div>
              <div className="flex mt-4 gap-2">
                {["js", "reactjs", "reactquery", "materialui"].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 border border-white/[0.2] rounded-full bg-black-100 p-1 flex justify-center items-center"
                  >
                    <img src={`/icons/${i}.svg`} alt="i" />
                  </div>
                ))}
              </div>
            </div>
          </PinContainer>
        </div>
      ),
    },
    {
      title: "Siswamedia",
      description:
        "Siswamedia is a comprehensive learning management system designed to help schools efficiently manage student tasks, exams, and payments. The platform provides a centralized hub for teachers, students, and administrators to streamline educational workflows and improve communication.",
      content: (
        <div className="w-full flex items-center">
          <PinContainer title="Siswamedia" href="https://www.siswamedia.com/">
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem] ">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                Siswamedia
              </h3>
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-siswamedia bg-white bg-no-repeat bg-center bg-contain"></div>
              <div className="flex mt-4 gap-2">
                {["js", "reactjs", "redux", "antd"].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 border border-white/[0.2] rounded-full bg-black-100 p-1 flex justify-center items-center"
                  >
                    <img src={`/icons/${i}.svg`} alt="i" />
                  </div>
                ))}
              </div>
            </div>
          </PinContainer>
        </div>
      ),
    },
    {
      title: "Beyondrun",
      description:
        "A comprehensive running app designed to help runners of all levels track their runs, set goals, and analyze their performance. The app provides detailed statistics, route mapping, and social features to keep runners motivated and connected.",
      content: (
        <div className="w-full flex items-center">
          <PinContainer title="Beyondrun" href="https://www.beyondrun.com/">
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem] ">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                Beyondrun
              </h3>
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-beyondrun bg-white bg-no-repeat bg-center bg-contain"></div>
              <div className="flex mt-4 gap-2">
                {["typescript", "nextjs", "reactquery", "antd"].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 border border-white/[0.2] rounded-full bg-black-100 p-1 flex justify-center items-center"
                  >
                    <img src={`/icons/${i}.svg`} alt="i" />
                  </div>
                ))}
              </div>
            </div>
          </PinContainer>
        </div>
      ),
    },
    {
      title: "Vitaport",
      description:
        "Siswamedia is a comprehensive learning management system designed to help schools efficiently manage student tasks, exams, and payments. The platform provides a centralized hub for teachers, students, and administrators to streamline educational workflows and improve communication.",
      content: (
        <div className="w-full flex items-center">
          <PinContainer title="Vitaport" href="https://app.vitaport.au/">
            <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem] ">
              <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                Vitaport
              </h3>
              <div className="flex flex-1 w-full rounded-lg mt-4 bg-vitaport bg-white bg-no-repeat bg-center bg-contain"></div>
              <div className="flex mt-4 gap-2">
                {["typescript", "vitejs", "reactquery", "tailwindcss"].map(
                  (i) => (
                    <div
                      key={i}
                      className="h-6 w-6 border border-white/[0.2] rounded-full bg-black-100 p-1 flex justify-center items-center"
                    >
                      <img src={`/icons/${i}.svg`} alt="i" />
                    </div>
                  )
                )}
              </div>
            </div>
          </PinContainer>
        </div>
      ),
    },
  ];
  return (
    <div className="min-h-screen px-4">
      <div className="mb-12">
        <TextGenerateEffect
          words="A small selection of recent projects"
          className="text-center text-[40px] md:text-4xl lg:text-5xl"
          effectStartIdx={3}
        />
      </div>
      <StickyScroll
        content={content}
        contentClassName="!bg-transparent w-unset"
      />
    </div>
  );
}

export default Projects;
