import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Clock3,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: BookOpenCheck,
    title: "Create with confidence",
    description:
      "Build thoughtful exams in minutes with flexible question types and simple tools.",
  },
  {
    icon: ShieldCheck,
    title: "Keep every exam fair",
    description:
      "Give learners a focused, reliable testing experience from start to finish.",
  },
  {
    icon: Sparkles,
    title: "Make results meaningful",
    description:
      "Turn clear, organized results into your next step for every learner.",
  },
];

function BrandMark() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-default text-white shadow-sm">
        <GraduationCap aria-hidden="true" className="size-6" strokeWidth={2.2} />
      </span>
      <span className="text-xl font-bold tracking-tight text-gray-900">
        Assessly
      </span>
    </Link>
  );
}

function ExamPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[540px] px-3 py-6 sm:px-7"
    >
      <div className="absolute left-0 top-14 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-surface px-4 py-3 shadow-lg shadow-blue-950/5 sm:flex">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <span>
          <span className="block text-xs text-gray-500">Answers saved</span>
          <span className="block text-sm font-semibold text-gray-900">
            You&apos;re right on track
          </span>
        </span>
      </div>

      <div className="absolute bottom-12 right-0 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-surface px-4 py-3 shadow-lg shadow-blue-950/5 sm:flex">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-blue-50 text-default">
          <Clock3 className="size-5" />
        </span>
        <span>
          <span className="block text-xs text-gray-500">Time remaining</span>
          <span className="block text-sm font-semibold text-gray-900">
            42 minutes
          </span>
        </span>
      </div>

      <div className="relative rounded-3xl border border-gray-200/80 bg-surface p-5 shadow-2xl shadow-blue-950/10 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-blue-50 text-default">
              <BookOpenCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Biology · Chapter 04
              </p>
              <p className="mt-0.5 text-xs text-gray-500">Practice assessment</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            In progress
          </span>
        </div>

        <div className="mt-7 flex items-center justify-between text-xs font-medium text-gray-500">
          <span>Question 8 of 20</span>
          <span>40% complete</span>
        </div>
        <div
          role="progressbar"
          aria-label="Exam progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={40}
          className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100"
        >
          <div className="h-full w-2/5 rounded-full bg-default" />
        </div>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-default">
            Multiple choice
          </p>
          <h2 className="mt-2 text-lg font-semibold leading-snug text-gray-900 sm:text-xl">
            Which structure is primarily responsible for producing energy in a
            cell?
          </h2>
        </div>

        <div className="mt-5 space-y-3">
          {[
            ["A", "The nucleus"],
            ["B", "The mitochondrion"],
            ["C", "The ribosome"],
          ].map(([letter, answer], index) => (
            <div
              key={letter}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                index === 1
                  ? "border-default bg-blue-50/70 text-gray-900"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              <span
                className={`inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold ${
                  index === 1
                    ? "bg-default text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {letter}
              </span>
              <span>{answer}</span>
              {index === 1 && (
                <Check className="ml-auto size-4 text-default" strokeWidth={2.5} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
          <span className="text-sm font-medium text-gray-500">Previous</span>
          <span className="inline-flex items-center gap-2 rounded-lg bg-default px-4 py-2.5 text-sm font-semibold text-white">
            Next question <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-surface">
      <header className="relative z-10 border-b border-gray-100 bg-surface/90">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <BrandMark />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex"
          >
            <Link href="#features" className="transition-colors hover:text-default">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="transition-colors hover:text-default"
            >
              How it works
            </Link>
            <Link href="#for-everyone" className="transition-colors hover:text-default">
              For everyone
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:text-default sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-default px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-default"
            >
              Get started <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative bg-gradient-to-br from-blue-50 via-surface to-gray-50">
        <div className="pointer-events-none absolute -right-32 -top-40 size-[520px] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 size-[420px] rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-5 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-surface/80 px-3.5 py-2 text-xs font-semibold text-blue-800 shadow-sm">
              <Sparkles aria-hidden="true" className="size-4 text-default" />
              A better way to learn and assess
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              Exams that move learning{" "}
              <span className="text-default">forward.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Create, take, and understand assessments in one calm, simple
              space. Less friction for educators. More confidence for learners.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-default px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-default"
              >
                Create your free account
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-surface px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
              >
                See how it works
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {["A", "M", "J"].map((initial, index) => (
                  <span
                    key={initial}
                    className={`inline-flex size-8 items-center justify-center rounded-full border-2 border-surface text-[11px] font-semibold text-white ${
                      index === 0
                        ? "bg-blue-500"
                        : index === 1
                          ? "bg-emerald-600"
                          : "bg-violet-500"
                    }`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <span>
                Made for the people who make learning happen.
              </span>
            </div>
          </div>

          <ExamPreview />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-default">
            Everything in one place
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            Good assessments make a difference.
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            From the first question to the final result, Assessly helps make
            every step feel clear and considered.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-surface p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-blue-50 text-default">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="how-it-works"
        className="bg-blue-950 text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-200">
              Simple by design
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              More focus on learning. Less time figuring things out.
            </h2>
            <p className="mt-4 leading-7 text-blue-100/80">
              Whether you&apos;re preparing an assessment or sitting down to
              take one, everything feels right where it should be.
            </p>
            <Link
              href="/register"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-white transition hover:text-blue-200"
            >
              Get started with Assessly
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div
            id="for-everyone"
            className="grid gap-3 sm:grid-cols-2"
          >
            {[
              ["For educators", "Build exams and keep your class moving."],
              ["For learners", "Practice with a clear path to progress."],
              ["For teams", "Bring your assessments into one workspace."],
              ["For every goal", "Make each result useful for what comes next."],
            ].map(([title, description], index) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-blue-200">
                  <Check
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={2.5}
                  />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-blue-100/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <BrandMark />
          <p className="text-sm text-gray-500">
            A clearer way to learn, teach, and grow.
          </p>
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Assessly
          </p>
        </div>
      </footer>
    </main>
  );
}
