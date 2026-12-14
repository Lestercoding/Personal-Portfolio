function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-slate-200 bg-white py-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>&copy; {year} Lester Jimeno. Built with React, Vite &amp; Tailwind CSS.</p>

        <div className="flex items-center gap-5">
          <a
            href="#hero"
            className="font-medium hover:text-[#003366] dark:hover:text-[#7fa6d6]"
          >
            Back to top
          </a>
          <a
            href="https://github.com/Lestercoding/Personal-Portfolio"
            target="_blank"
            rel="noreferrer"
            className="font-medium hover:text-[#003366] dark:hover:text-[#7fa6d6]"
          >
            GitHub Source
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
