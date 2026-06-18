import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Project Kinetix Frontend",
    description:
      "A full-stack web application built with React and Node.js that helps teams collaborate in real-time.",
    tech: ["React", "Node.js", "Java Script"],
    demoUrl: "https://kineti-x-frontend.vercel.app/",
    repoUrl: "https://github.com/poomichopoom-p/KinetiX_Frontend.git",
  },
  {
    id: "2",
    title: "Project Kinetix backend",
    description:
      "Built a robust backend application that powers frontend applications through RESTful APIs, authentication, and efficient data management.",
    tech: ["MongoDB", "Mongoose", "Express", "Java Script"],
    repoUrl: "https://github.com/poomichopoom-p/Kinetix_backend.git",
  },
  {
    id: "3",
    title: "Personal Project",
    description:
      "CLI tool for automating deployment workflows with zero-config setup.",
    tech: ["MongoDB", "Mongoose", "Express", "Java Script"],
    repoUrl: "https://github.com/poomichopoom-p/Kinetix_backend.git",
    demoUrl: "https://example.com",
  },
];
