import { useState } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <main
      className={`relative flex min-h-screen items-center justify-center bg-slate-100 px-4 py-20 transition-colors duration-300 sm:px-6 ${
        isDark ? "dark" : ""
      } dark:bg-slate-950`}
    >
      <button
        type="button"
        onClick={() => setIsDark((current) => !current)}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        aria-pressed={isDark}
        className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:right-6 sm:top-6"
      >
        <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
        {isDark ? "Light mode" : "Dark mode"}
      </button>

      <article className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0px_5px_15px_rgba(120,13,56,0.2)] transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
        <header className="relative flex flex-col items-center bg-gradient-to-br from-violet-700 via-indigo-600 to-blue-500 px-6 pb-6 pt-8 text-center">
          <div className="mb-4 grid h-20 w-20 place-items-center rounded-full border-4 border-white/80 bg-white text-2xl font-bold tracking-wide text-violet-700 shadow-lg">
            HC
          </div>
          <p className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white">
            Open to opportunities
          </p>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Harsh Chauhan
          </h1>
          <p className="mt-1 text-sm font-medium text-indigo-100">
            Computer Engineering
          </p>
        </header>

        <section className="p-6 sm:p-8">
          <p className="text-center text-sm leading-6 text-slate-600 dark:text-slate-300">
            Interested in technology and creating useful digital experiences.
          </p>

          <dl className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Location
              </dt>
              <dd className="text-right text-sm font-semibold text-slate-800 dark:text-slate-100">
                Surat, Gujarat
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-t border-slate-200 pt-3 dark:border-slate-700">
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Education
              </dt>
              <dd className="max-w-[65%] text-right text-sm font-semibold text-[#2563EB] dark:text-slate-100">
                B.E. in Computer Engineering
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="flex-1 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              Follow
            </button>
            <button
              type="button"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-violet-500 dark:hover:bg-slate-700 dark:focus:ring-offset-slate-900"
            >
              Message
            </button>
            <button className="rounded-[20px] border ">Harsh</button>
          </div>
        </section>
      </article>
    </main>
  );
}

export default App;
