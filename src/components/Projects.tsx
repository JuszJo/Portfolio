import Image from "next/image";
import { projects } from "@/data/projects";
import Card from "./ui/Card";
import Slider from "./ui/Slider";
import Section from "./ui/Section";

export default function Projects() {
  return (
    <Section id="projects-section" title="Selected work" link={{ href: "https://github.com/JuszJo", label: "My GitHub" }}>

      <Slider label="projects" rows={2}>
        {projects.map((project) => (
          <Card
            key={project.slug}
            href={`/projects/${project.slug}`}
            title={project.title}
            description={project.summary}
            className="snap-start"
            meta={project.stack.join(", ")}
            mono
            image={
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
                className="object-cover object-top"
              />
            }
          />
        ))}
      </Slider>

    </Section>
  );
}