import Image from "next/image";

import github from "@/assets/github.png";
import { projects } from "@/data/projects";
import ProjectCard from "./ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects-section" className="bg-tertiary">
      <div className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px]">
        <h2 className="text-center pt-[3rem] text-white font-medium tracking-tight text-[1.5em] leading-[normal]">
          Things I&apos;ve Built
        </h2>
        <div className="py-[10rem] flex flex-col gap-[15rem] max-[800px]:gap-[10rem]">
          {projects.map((value, index) => (
            <ProjectCard
              project={value}
              reversed={index % 2 !== 0}
              priority={index === 0}
              key={value.slug}
            />
          ))}
        </div>
        <div>
          <div className="pb-[6rem]">
            <h2 className="text-center pt-0 text-white font-medium tracking-tight text-[1.5em] leading-[normal]">
              View my other projects
            </h2>
            <div className="mt-[1rem] flex items-center justify-center gap-[0.5rem]">
              <Image
                src={github}
                alt="GitHub"
                width={20}
                height={20}
                className="w-[20px] h-[20px]"
              />
              <a
                className="text-lg text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                href="https://github.com/JuszJo"
                target="_blank"
                rel="noreferrer"
              >
                Github
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
