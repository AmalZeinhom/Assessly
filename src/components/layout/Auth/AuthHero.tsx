import logo from "@/assets/logo.png";
import Image from "next/image";
import { Brain, BookOpenCheck, RectangleEllipsis } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Tailored Diplomas",
    text: "Choose from specialized tracks like Frontend, Backend, and Mobile Development.",
  },
  {
    icon: BookOpenCheck,
    title: "Focused Exams",
    text: "Access topic-specific tests including HTML, CSS, JavaScript, and more.",
  },
  {
    icon: RectangleEllipsis,
    title: "Smart Multi-Step Forms",
    text: "Choose from specialized tracks like Frontend, Backend, and Mobile Development.",
  },
];

export default function AuthHero() {
  return (
    <aside className="relative hidden overflow-hidden bg-[#f3f8ff] lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:px-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 100% 60% at 100% 35%, rgba(96,165,250,0.45), transparent 60%),
            radial-gradient(ellipse 100% 55% at 20% 100%, rgba(96,165,250,0.45), transparent 70%)
          `,
        }}
      />

      <div className="z-50 p-10 flex flex-col gap-8 items-start">
        <Image src={logo} alt="Assessly" className="h-auto w-50" />

        <h1 className="text-2xl max-w-md leading-snug font-extrabold text-gray-800 font-inter">
          Empower your learning journey with our smart exam platform.
        </h1>

        <div className="mt-10 space-y-6">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-8 w-8 border-2 items-center justify-center border-blue-600 text-blue-600">
                <Icon size={22} aria-hidden />
              </span>

              <div>
                <h2 className="font-mono text-xl font-bold text-blue-600">
                  {title}
                </h2>
                <p className="mt-1 max-w-xs font-mono text-sm leading-relaxed text-gray-600">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </div>
      </div>
    </aside>
  );
}


/*
<div className="flex flex-col gap-5">
          <div className="flex items-start gap-5">
            <div className="border-2 border-default p-1 h-8 w-8 flex items-center">
              <Brain size={24} className="text-default" />
            </div>

            <div className="flex flex-col gap-1 font-mono">
              <h2 className="font-semibold text-blue-600 text-xl">
                Tailored Diplomas
              </h2>
              <p className="text-gray-700 text-md max-w-100">
                Choose from specialized tracks like Frontend, Backend, and
                Mobile Development.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="border-2 border-default p-1 h-8 w-8 flex items-center">
              <BookOpenCheck size={24} className="text-default" />
            </div>

            <div className="flex flex-col gap-1 font-mono">
              <h2 className="font-semibold text-blue-600 text-xl">
                Focused Exams
              </h2>
              <p className="text-gray-700 text-md max-w-100">
                Access topic-specific tests including HTML, CSS, JavaScript, and
                more.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="border-2 border-default p-1 h-8 w-8 flex items-center">
              <RectangleEllipsis size={24} className="text-default" />
            </div>

            <div className="flex flex-col gap-1 font-mono">
              <h2 className="font-semibold text-blue-600 text-xl">
                Smart Multi-Step Forms
              </h2>
              <p className="text-gray-700 text-md max-w-100">
                Choose from specialized tracks like Frontend, Backend, and
                Mobile Development.
              </p>
            </div>
          </div>
        </div>
*/