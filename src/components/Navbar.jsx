import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const { theme, dispatch } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          onClick={closeMenu}
          aria-label="JL.dev home"
          className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          JL<span className="text-[#f2a900]">.</span>dev
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
          className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#003366] dark:text-slate-300 dark:hover:text-[#7fa6d6]"
            >
              {label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => dispatch({ type: "TOGGLE_THEME" })}
            className="cursor-pointer rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </nav>
      </div>

      {/* Mobile collapsible navigation */}
      {menuOpen && (
        <nav
          id="site-nav"
          aria-label="Mobile"
          className="flex flex-col gap-2 border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          {NAV_ITEMS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              dispatch({ type: "TOGGLE_THEME" });
              closeMenu();
            }}
            className="mt-1 cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-left text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
          >
            {theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode"}
          </button>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
