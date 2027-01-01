import type { StaticImageData } from "next/image";

// import project3 from "@/assets/proj3.png";
import project11 from "@/assets/proj11.webp";
import project13 from "@/assets/proj13.webp";
import project14 from "@/assets/proj14.webp";

export interface ProjectLinks {
  site?: string;
  github?: string;
  appStore?: string;
  playStore?: string;
}

export interface ProjectCaseStudy {
  problem?: string[];
  role: string[];
  technicalDecisions: string[];
  outcome: string[];
}

export interface ProjectItem {
  slug: string;
  image: StaticImageData;
  title: string;
  description: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  stack: string[];
  site: string;
  links: ProjectLinks;
  caseStudy: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    slug: "quaga",
    image: project14,
    title: "Quaga Mobile App",
    description:
      "The Quaga mobile app puts the essentials of property management in your pocket. Manage tenants, mark up maintenance requests, share documents easily and so much more, wherever you are. Developed for Quaga Global LTD.",
    summary: "Property management on iOS and Android.",
    seoTitle: "Quaga Mobile App Case Study | Joshua Ubani-Wokoma",
    seoDescription:
      "Case study for the Quaga React Native property management mobile app built with Expo, TypeScript, Node.js, and MongoDB.",
    stack: ["React Native", "Expo", "Typescript", "Node.js", "MongoDB"],
    site: "https://apps.apple.com/ng/app/quaga/id6748447263",
    links: {
      appStore: "https://apps.apple.com/ng/app/quaga/id6748447263",
      playStore: "https://play.google.com/store/apps/details?id=com.quagaltd.quaga&hl=en",
    },
    caseStudy: {
      problem: [
        "Managing rental properties often involves a lot of manual work and communication between landlords, property managers, and tenants. Tasks such as tracking rent payments, managing tenant information, handling maintenance requests, and keeping property records are frequently handled through phone calls, messaging apps, spreadsheets, and physical documents.",
        "There was a need for a centralized mobile solution that could simplify property management, improve communication between stakeholders, and make everyday rental management tasks easier to handle.",
      ],
      role: [
        "I built both the mobile app and the backend solo for Quaga Global LTD, implementing the UI from designs created by a designer.",
      ],
      technicalDecisions: [
        "Used React Native, Expo, and TypeScript to build and ship the mobile app from a single codebase with type safety between the client and API.",
        "Built the backend with Node.js and MongoDB to power core workflows such as tenant management, maintenance requests, and document sharing.",
      ],
      outcome: [
        "Launched on both the Apple App Store and Google Play Store for Quaga Global LTD, giving landlords, property managers, and tenants mobile access to core rental management workflows.",
      ],
    },
  },
  {
    slug: "quaga-web",
    image: project11,
    title: "Quaga | Web App",
    description:
      "Quaga is a full-featured property management platform built for landlords, property managers, and letting agents. It streamlines rental operations by combining essential tools into a single, easy-to-use web application. Developed for Quaga Global LTD.",
    summary: "Rental operations for landlords, managers and agents.",
    seoTitle: "Quaga Web App Case Study | Joshua Ubani-Wokoma",
    seoDescription:
      "Case study for the Quaga property management web platform built with React, TypeScript, Node.js, Redis, and MongoDB.",
    stack: ["React", "Typescript", "Node.js", "Redis", "MongoDB"],
    site: "https://quagapro.com",
    links: {
      site: "https://quagapro.com",
    },
    caseStudy: {
      problem: [
        "Managing rental properties often involves a lot of manual work and communication between landlords, property managers, and tenants. Tasks such as tracking rent payments, managing tenant information, handling maintenance requests, and keeping property records are frequently handled through phone calls, messaging apps, spreadsheets, and physical documents.",
        "There was a need for a centralized web solution that could simplify property management, improve communication between stakeholders, and make everyday rental management tasks easier to handle.",
      ],
      role: [
        "I built the backend solo for the Quaga web platform. I also built the v1 frontend; the currently live v2 React frontend was built by another developer.",
      ],
      technicalDecisions: [
        "Built the backend with Node.js, MongoDB, and Redis, using TypeScript to keep the codebase structured and maintainable.",
      ],
      outcome: [
        "Launched in production for Quaga Global LTD, powering day-to-day rental operations for landlords, property managers, and letting agents.",
      ],
    },
  },
  {
    slug: "purity-healthcare",
    image: project13,
    title: "Purity Healthcare",
    description:
      "Designed and developed a landing page for a health care provider which showcases the services provided, testimonials and contact details.",
    summary: "Landing page for a health care provider.",
    seoTitle: "Purity Healthcare Case Study | Joshua Ubani-Wokoma",
    seoDescription:
      "Case study for designing and developing the Purity Healthcare landing page with HTML and CSS.",
    stack: ["HTML", "CSS"],
    site: "https://purityhealthcare.com/",
    links: {
      site: "https://purityhealthcare.com/",
    },
    caseStudy: {
      problem: [
        "Purity Healthcare needed a clean, straightforward online presence where prospective patients could quickly understand their services, see testimonials, and find how to get in touch.",
      ],
      role: [
        "I handled both the design and development solo for Purity Healthcare, creating a landing page that presents their services, testimonials, and contact details.",
      ],
      technicalDecisions: [
        "Built with plain HTML and CSS (no frontend framework) to keep the site fast, lightweight, and simple to maintain for a business landing page.",
        "Focused the layout on clarity so visitors can quickly find services, testimonials, and contact information.",
      ],
      outcome: [
        "Launched live, giving Purity Healthcare a fast, easy-to-navigate landing page for visitors to explore their services and reach out.",
      ],
    },
  },
  // {
  //   slug: "pathfinding-visualizer",
  //   image: project3,
  //   title: "Pathfinding Visualizer",
  //   description:
  //     "A Website that visualizes the process of Breadth First Search and how it navigates its way to locate specific nodes in a graph. built with vanilla javascript(no canvas e.t.c).",
  //   seoTitle: "Pathfinding Visualizer Case Study | Joshua Ubani-Wokoma",
  //   seoDescription:
  //     "Case study for a Breadth First Search (BFS) pathfinding visualizer built with vanilla JavaScript, HTML, and CSS without Canvas.",
  //   stack: ["Vanilla Javascript", "HTML&CSS", "Algorithms"],
  //   site: "https://juszjo.github.io/graph",
  //   links: {
  //     site: "https://juszjo.github.io/graph",
  //     github: "https://github.com/JuszJo/shortest-path",
  //   },
  //   caseStudy: {
  //     role: [
  //       "I designed and built the visualizer from scratch using vanilla JavaScript, HTML, and CSS as a solo personal project.",
  //     ],
  //     technicalDecisions: [
  //       "Intentionally avoided HTML canvas and rendered nodes with plain DOM elements to test and sharpen direct DOM manipulation skills.",
  //       "Used setTimeout wrapped in Promises to pace and animate each step of the Breadth First Search traversal.",
  //     ],
  //     outcome: [
  //       "Shipped as a live interactive demo on GitHub Pages with the source code open on GitHub.",
  //     ],
  //   },
  // },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
