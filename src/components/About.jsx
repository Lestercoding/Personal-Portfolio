import { useCallback, useMemo, useState, useTransition } from "react";
import FilterPills from "./FilterPills";
import { profile, skillCategories, skills } from "../data/portfolioData";

const ALL = "All";
const SKILL_FILTERS = [ALL, ...skillCategories];

function SkillItem({ name, detail, category }) {
  return (
    <li className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-slate-700">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#003366] dark:text-[#7fa6d6]">
          {category}
        </span>
        <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
          {name}
        </h3>
      </div>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{detail}</p>
    </li>
  );
}

function About() {
  const [category, setCategory] = useState(ALL);
  const [isPending, startTransition] = useTransition();

  const visibleSkills = useMemo(
    () => (category === ALL ? skills : skills.filter((skill) => skill.category === category)),
    [category]
  );

  const handleFilter = useCallback((next) => {
    startTransition(() => setCategory(next));
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2
        id="about-heading"
        className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        About &amp; Tech Stack
      </h2>

      <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Skills &amp; Experience
          </h3>
          <FilterPills
            label="Filter skills by category"
            options={SKILL_FILTERS}
            active={category}
            onChange={handleFilter}
          />
        </div>

        {visibleSkills.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No skills under this category yet. Pick another filter above.
          </p>
        ) : (
          <ul
            aria-busy={isPending}
            className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 transition-opacity ${
              isPending ? "opacity-60" : "opacity-100"
            }`}
          >
            {visibleSkills.map(({ id, name, detail, category: skillCategory }) => (
              <SkillItem key={id} name={name} detail={detail} category={skillCategory} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default About;
