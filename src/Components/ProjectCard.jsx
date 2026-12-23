import { ArrowUpRight } from "lucide-react";


export default function ProjectCard({ project }) {
  return (
    <div className="group overflow-hidden rounded-2xl border-3 border-ink bg-white text-ink shadow-[7px_8px_0_#111827]">

      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-2 text-xs text-ink backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="p-6">

        <h3 className="font-heading text-xl font-semibold text-ink">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-ink/80">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink/20 px-3 py-1.5 text-xs text-ink/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand"
        >
          View Project <span className="sr-only">: {project.title} (opens in new tab)</span> <ArrowUpRight size={17} />
        </a>

      </div>
    </div>
  );
}
