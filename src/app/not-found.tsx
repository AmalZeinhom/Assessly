import Link from "next/link";
import { ArrowRight, BookOpenCheck, Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-12 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-blue-200/30 blur-3xl sm:size-96"
      />

      <section className="relative w-full max-w-xl rounded-3xl border border-white bg-white/90 p-6 text-center shadow-xl shadow-blue-950/5 backdrop-blur sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <SearchX size={30} strokeWidth={1.7} aria-hidden="true" />
        </div>

        <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-blue-600">
          ERROR 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-600 sm:text-base">
          This page may have moved, or the address may be incorrect. Let’s get
          you back to your learning space.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Home size={17} aria-hidden="true" />
            Go to home
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <BookOpenCheck size={17} aria-hidden="true" />
            Sign in
          </Link>
        </div>
      </section>
    </main>
  );
}
