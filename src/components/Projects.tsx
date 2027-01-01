import Image from "next/image";
import { projects } from "@/data/projects";
import Card from "./ui/Card";
import Slider from "./ui/Slider";
import Section from "./ui/Section";

export default function Projects() {
  return (
    <Section id="projects-section" title="Selected work" link={{ href: "https://github.com/JuszJo", label: "All on GitHub" }}>
      <Slider label="projects">
        {projects.map((project) => (
          <Card
            key={project.slug}
            href={`/projects/${project.slug}`}
            title={project.title}
            description={project.summary}
            className="shrink-0 basis-[85%] snap-start md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
            meta={project.stack.join(", ")}
            mono
            image={<Image src={project.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw" className="object-cover object-top" />}
          />
        ))}
      </Slider>
    </Section>
  );
}