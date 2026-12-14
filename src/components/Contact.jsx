import { useState } from "react";
import { contacts } from "../data/portfolioData";

const EMPTY_FORM = { name: "", email: "", message: "" };

const ICON_PATHS = {
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  code: "M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 6l-3 12",
  link: "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1 M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",
};

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (message.trim().length < 10) {
    errors.message = "Write a message of at least 10 characters.";
  }
  return errors;
}

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setForm(EMPTY_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Direct links column */}
        <div className="lg:col-span-2">
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Get in Touch
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Have a question about my coursework, want to collaborate on a project, or just want to connect? Send a message or reach out directly.
          </p>

          <ul className="mt-6 space-y-4">
            {contacts.map(({ icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="mt-0.5 rounded-lg bg-slate-100 p-2 text-[#003366] dark:bg-slate-800 dark:text-[#7fa6d6]">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={ICON_PATHS[icon]} />
                  </svg>
                </span>
                <div className="text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-[#003366] dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-[#7fa6d6]"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-600 dark:text-slate-300">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Controlled contact form column */}
        <div className="lg:col-span-3">
          {submittedData && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold">Message preview ready, {submittedData.name}!</p>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="cursor-pointer text-xs font-semibold underline"
                >
                  Dismiss
                </button>
              </div>
              <p className="mt-1 text-xs opacity-90">
                From: {submittedData.email}. Message: &ldquo;{submittedData.message}&rdquo;
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Juan Dela Cruz"
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003366] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-[#7fa6d6]"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003366] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-[#7fa6d6]"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003366] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-[#7fa6d6]"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#002244] dark:bg-[#7fa6d6] dark:text-slate-950 dark:hover:bg-[#9bbbe2]"
              >
                Send Message
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setErrors({});
                }}
                className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
