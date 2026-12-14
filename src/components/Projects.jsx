import { useCallback, useMemo, useState } from "react";
import FilterPills from "./FilterPills";
import Modal from "./Modal";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/portfolioData";

const ALL = "All";
const PROJECT_FILTERS = [ALL, ...new Set(projects.map((p) => p.category))];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState(ALL);
  const [openProjectId, setOpenProjectId] = useState(null);

  const visibleProjects = useMemo(
    () =>
      selectedCategory === ALL
        ? projects
        : projects.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  );

  const openProject = useCallback((id) => setOpenProjectId(id), []);
  const closeProject = useCallback(() => setOpenProjectId(null), []);
  const activeProject = projects.find((project) => project.id === openProjectId);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Featured Projects
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Selected coursework, web builds, hardware diagnostics, and media projects.
          </p>
        </div>

        <FilterPills
          label="Filter projects by category"
          options={PROJECT_FILTERS}
          active={selectedCategory}
          onChange={setSelectedCategory}
        />
      </div>

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <ProjectCard {...project} onViewDetails={openProject} />
          </li>
        ))}
      </ul>

      {activeProject && (
        <Modal title={activeProject.title} onClose={closeProject}>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {activeProject.category} • {activeProject.isCompleted ? "Completed" : "Ongoing"}
          </p>

          {activeProject.embedUrl && (
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              <iframe
                src={activeProject.embedUrl}
                title={`${activeProject.title} video preview`}
                className="aspect-video w-full"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {activeProject.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Modal>
      )}
    </section>
  );
}

export default Projects;
