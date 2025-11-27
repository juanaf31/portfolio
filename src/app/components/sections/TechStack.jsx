import React from "react";
import { BentoGrid, BentoGridItem } from "../ui/BentoGrid";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";

export function TechStack() {
  return (
    <BentoGrid className="max-w-4xl mx-auto">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          icon={item.icon}
          className={i === 3 || i === 6 ? "md:col-span-2" : ""}
        />
      ))}
    </BentoGrid>
  );
}
const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100"></div>
);
const TechIcon = ({ name }) => (
  <div className="flex items-center justify-center w-full h-full">
    <img src={`/icons/${name}.svg`} alt={name} className="w-12 h-12" />
  </div>
);

const items = [
  {
    title: "React & Next.js",
    description: "Building modern, performant web applications with React and Next.js framework.",
    header: <TechIcon name="reactjs" />,
    icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "TypeScript",
    description: "Writing type-safe, scalable code with TypeScript for better developer experience.",
    header: <TechIcon name="typescript" />,
    icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Vue & Nuxt.js",
    description: "Creating dynamic user interfaces with Vue.js and Nuxt.js framework.",
    header: <TechIcon name="vuejs" />,
    icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "State Management",
    description: "Managing complex application state with Redux, React Query, and modern solutions.",
    header: <TechIcon name="redux" />,
    icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Tailwind CSS",
    description: "Crafting beautiful, responsive designs with utility-first CSS framework.",
    header: <TechIcon name="tailwindcss" />,
    icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "UI Libraries",
    description: "Leveraging Material-UI, Ant Design, and Element UI for polished interfaces.",
    header: <TechIcon name="materialui" />,
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Modern Build Tools",
    description: "Optimizing development workflow with Vite, Webpack, and cutting-edge tooling.",
    header: <TechIcon name="vitejs" />,
    icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
  },
];
