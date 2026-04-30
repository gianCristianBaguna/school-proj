import { Project } from "../../lib/types";

export default function Card({ project }: { project: Project }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:scale-[1.02] transition">
      
      <div className="h-40 bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-lg mb-4"></div>

      <h2 className="text-xl font-bold">{project.title}</h2>

      <p className="text-gray-400 text-sm mt-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="text-xs bg-gray-800 px-2 py-1 rounded"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-4 text-sm">
        <a className="text-blue-400 hover:underline" href="#">
          GitHub
        </a>
        <a className="text-purple-400 hover:underline" href="#">
          Live Demo
        </a>
      </div>
    </div>
  );
}