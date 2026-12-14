function ProjectCard({
  id,
  title,
  category,
  description,
  stack,
  embedUrl,
  projectUrl,
  videoUrl,
  linkLabel = "Sample Work",
  isCompleted,
  onViewDetails,
}) {
  const externalUrl = projectUrl || videoUrl;

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-xl border border-slate-200 border-l-4 bg-white p-5 text-left shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${
        isCompleted
          ? "border-l-[#f2a900]"
          : "border-l-[#003366] dark:border-l-[#7fa6d6]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isCompleted
                ? "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200"
                : "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200"
            }`}
          >
            {isCompleted ? "Completed" : "Ongoing"}
          </span>
        </div>

        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {category}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>

        {embedUrl && (
          <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
            <iframe
              src={embedUrl}
              title={`${title} video preview`}
              className="aspect-video w-full"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}

        <ul
          aria-label={`Tools used in ${title}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {stack.map((tool) => (
            <li
              key={tool}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button
          type="button"
          aria-label={`See highlights for ${title}`}
          onClick={() => onViewDetails(id)}
          className="cursor-pointer rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
        >
          See highlights
        </button>

        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${linkLabel} for ${title} (opens in a new tab)`}
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {linkLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
