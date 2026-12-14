import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="profile-name"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        className="h-40 w-full bg-slate-200 bg-cover bg-center sm:h-52 dark:bg-slate-800"
        style={profile.banner ? { backgroundImage: `url(${profile.banner})` } : undefined}
      />

      <div className="px-6 pb-8 sm:px-8">
        <div className="-mt-14 flex flex-col items-start gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
          <img
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            width="128"
            height="128"
            className="h-28 w-28 rounded-2xl border-4 border-white bg-slate-100 object-cover shadow-md sm:h-32 sm:w-32 dark:border-slate-900 dark:bg-slate-800"
          />

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-[#003366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#002244] dark:bg-[#7fa6d6] dark:text-slate-950 dark:hover:bg-[#9bbbe2]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="mt-5 text-left">
          <h1
            id="profile-name"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {profile.name}
          </h1>
          <p className="mt-1 text-base font-medium text-slate-600 dark:text-slate-300">
            {profile.subtitle}
          </p>

          <ul aria-label="Interests" className="mt-4 flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
