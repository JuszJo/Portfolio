"use client";

import { createContext, useContext, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import github from "@/assets/github.png";
import type { ProjectItem } from "@/data/projects";

export type { ProjectItem, ProjectLinks } from "@/data/projects";

interface ProjectCardContextValue {
  project: ProjectItem;
  reversed: boolean;
  priority: boolean;
}

const ProjectCardContext = createContext<ProjectCardContextValue | null>(null);

function useProjectCardContext() {
  const ctx = useContext(ProjectCardContext);
  if (!ctx) {
    throw new Error("ProjectCard subcomponents must be used within ProjectCard");
  }
  return ctx;
}

function ProjectCardWrapper({ children }: { children: ReactNode }) {
  const { reversed } = useProjectCardContext();

  return (
    <div
      className={`relative flex justify-between max-[1100px]:flex-col max-[1100px]:items-center max-[1100px]:text-center max-[1100px]:gap-[2rem] ${
        reversed ? "flex-row-reverse" : "text-right"
      }`}
    >
      {children}
    </div>
  );
}

function ProjectCardBorder() {
  const { reversed } = useProjectCardContext();

  return (
    <div
      className={`w-[700px] h-[450px] absolute -top-[25px] bg-transparent border-2 border-secondary rounded-[8px] max-[1100px]:w-[650px] max-[700px]:w-[99%] max-[700px]:h-[200px] max-[400px]:h-[150px] ${
        reversed
          ? "-right-[25px] max-[1100px]:right-1/2 max-[1100px]:translate-x-1/2"
          : "-left-[25px] max-[1100px]:left-1/2 max-[1100px]:-translate-x-1/2"
      }`}
    />
  );
}

function ProjectCardImage() {
  const { project, priority } = useProjectCardContext();

  return (
    <Link
      className="z-[1] max-[700px]:w-full"
      href={`/projects/${project.slug}`}
    >
      <div className="w-[700px] aspect-[4/3] rounded-[8px] overflow-hidden max-[700px]:w-full">
        <Image
          className="self-center transition-all duration-[250ms] ease-in-out cursor-pointer w-full h-full object-cover hover:scale-105"
          src={project.image}
          alt={project.title}
          sizes="(max-width: 700px) 100vw, 700px"
          priority={priority}
        />
      </div>
    </Link>
  );
}

function ProjectCardContent({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col justify-center">
      <p className="font-mono text-[0.9rem] tracking-wide text-secondary font-normal leading-[normal]">
        Featured Project
      </p>
      {children}
    </div>
  );
}

function ProjectCardTitle() {
  const { project } = useProjectCardContext();

  return (
    <h3 className="mt-[0.5rem] text-[1.5rem] text-white font-medium tracking-tight leading-[normal]">
      <Link
        href={`/projects/${project.slug}`}
        className="decoration-secondary underline-offset-4 hover:underline"
      >
        {project.title}
      </Link>
    </h3>
  );
}

function ProjectCardDescription() {
  const { project } = useProjectCardContext();

  return (
    <p className="max-w-[40rem] mt-[1rem] text-lg text-text-opacity leading-[1.7] max-[1100px]:max-w-max max-[800px]:text-[1rem]">
      {project.description}
    </p>
  );
}

function ProjectCardStack() {
  const { project, reversed } = useProjectCardContext();

  return (
    <div
      className={`flex flex-wrap gap-[1rem] mt-[1rem] max-[1100px]:justify-center ${
        reversed ? "" : "justify-end"
      }`}
    >
      {project.stack.map((value, index) => (
        <span key={index} className="font-mono text-[0.85rem] text-text-opacity-2">
          {value}
        </span>
      ))}
    </div>
  );
}

function ProjectCardGithub() {
  const { project, reversed } = useProjectCardContext();

  return (
    <div className={`flex items-center gap-[0.5rem] ${reversed ? "" : "justify-end"}`}>
      <Image
        src={github}
        alt="github icon"
        width={20}
        height={20}
        className="w-[20px] h-[20px]"
      />
      <a
        href={project.links.github}
        className="text-base text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
        target="_blank"
        rel="noreferrer"
      >
        Github
      </a>
    </div>
  );
}

function ProjectCardLive() {
  const { project } = useProjectCardContext();

  return (
    <div className="ml-[1.25rem]">
      <a
        href={project.site}
        target="_blank"
        rel="noreferrer"
        className="text-base text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline before:content-['•'] before:inline-block before:absolute before:scale-150 before:text-secondary before:font-bold before:-ml-[0.95rem]"
      >
        {project.links.appStore ? "App Store" : "Live Site"}
      </a>
    </div>
  );
}

function ProjectCardPlayStore() {
  const { project } = useProjectCardContext();

  return (
    <div className="ml-[1.25rem]">
      <a
        href={project.links.playStore}
        target="_blank"
        rel="noreferrer"
        className="text-base text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline before:content-['•'] before:inline-block before:absolute before:scale-150 before:text-secondary before:font-bold before:-ml-[0.95rem]"
      >
        Google Play
      </a>
    </div>
  );
}

function ProjectCardCaseStudy() {
  const { project } = useProjectCardContext();

  return (
    <div className="ml-[1.25rem]">
      <Link
        href={`/projects/${project.slug}`}
        className="text-base text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline before:content-['•'] before:inline-block before:absolute before:scale-150 before:text-secondary before:font-bold before:-ml-[0.95rem]"
      >
        Case Study
      </Link>
    </div>
  );
}

function ProjectCardSources() {
  const { project, reversed } = useProjectCardContext();

  return (
    <div
      className={`flex flex-wrap items-center mt-[1rem] gap-[0.5rem] max-[1100px]:justify-center ${
        reversed ? "" : "justify-end"
      }`}
    >
      {project.links.github && <ProjectCardGithub />}
      <ProjectCardLive />
      {project.links.playStore && <ProjectCardPlayStore />}
      <ProjectCardCaseStudy />
    </div>
  );
}

export default function ProjectCard({
  project,
  reversed,
  priority = false,
}: {
  project: ProjectItem;
  reversed: boolean;
  priority?: boolean;
}) {
  return (
    <ProjectCardContext.Provider value={{ project, reversed, priority }}>
      <ProjectCardWrapper>
        <ProjectCardBorder />
        <ProjectCardImage />
        <ProjectCardContent>
          <ProjectCardTitle />
          <ProjectCardDescription />
          <ProjectCardStack />
          <ProjectCardSources />
        </ProjectCardContent>
      </ProjectCardWrapper>
    </ProjectCardContext.Provider>
  );
}
