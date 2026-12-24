import { BookOpenCheck, LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main
      className="grid min-h-dvh w-full place-items-center bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-10 sm:px-6"
      aria-busy="true"
      aria-live="polite"
    >
      <section className="w-full max-w-4xl rounded-3xl border border-gray-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <BookOpenCheck size={23} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Assessly
              </p>
              <h1 className="mt-1 text-lg font-semibold text-gray-900">
                Preparing your workspace
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
            <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
            <span>Loading</span>
          </div>
        </div>

        <div className="mt-8 animate-pulse space-y-5" aria-hidden="true">
          <div className="h-10 w-2/3 max-w-sm rounded-lg bg-gray-100" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="space-y-4 rounded-2xl border border-gray-100 p-4"
              >
                <div className="aspect-[16/10] rounded-xl bg-blue-50" />
                <div className="h-4 w-3/4 rounded bg-gray-100" />
                <div className="h-3 w-full rounded bg-gray-100" />
                <div className="h-3 w-2/3 rounded bg-gray-100" />
              </div>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">
          Loading page content
        </p>
      </section>
    </main>
  );
}
