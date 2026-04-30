import Card from "../../components/ui/Card";
import { projects } from "../../data/project";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="text-3xl font-bold text-center mb-10">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}