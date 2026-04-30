import { Project } from "../lib/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Uplift Website",
    description: "Personal developer portfolio built with Next.js",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    imageUrl: "/images/project1.png",
    githubUrl: "https://github.com/Uplift",
    liveUrl: "https://www.upliftfoundationint.org/",
  },
  {
    id: 2,
    title: "Wisdomous Website",
    description: "Modern shopping UI design",
    technologies: ["React", "Tailwind"],
    imageUrl: "/images/project2.png",
    githubUrl: "https://github.com/wisdomous",
    liveUrl: "https://www.wisdomous.tech",
  },
  {
    id: 3,
    title: "School System",
    description: "Enrollment and grading system",
    technologies: ["Next.js", "MySQL"],
    imageUrl: "/images/project3.png",
    githubUrl: "https://github.com/yourrepo",
    liveUrl: "https://yourvercel.app",
  },
];