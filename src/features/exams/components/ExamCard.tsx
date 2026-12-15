import Image from "next/image";
import Link from "next/link";
import { Clock3, CircleHelp, ArrowRight } from "lucide-react";
import type { Exam } from "../types/exams.type";

interface ExamCardProps {
  exam: Exam;
}

export default function ExamCard({ exam }: ExamCardProps) {
  return (
    <article className="group relative flex gap-4 bg-blue-50 p-2 transition-colors hover:bg-blue-100/70 rounded-lg">
      <div className="relative size-14 shrink-0 border border-blue-200 bg-blue-100 rounded-lg">
        <Image
          src={exam.image}
          alt={exam.title}
          fill
          sizes="56px"
          className="object-contain p-1"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-blue-600">{exam.title}</h2>

          <div className="flex items-center gap-3 text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <CircleHelp size={13} />
              {exam.questionsCount} Questions
            </span>

            <span className="flex items-center gap-1">
              <Clock3 size={13} />
              {exam.duration} minutes
            </span>
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">
          {exam.description}
        </p>

        <div className="mt-2 flex justify-end">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Link
              href={`/diplomas/${exam.diplomaId}/exams/${exam.id}`}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg invisible translate-y-1 opacity-0
                        transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
                        focus-visible:visible focus-visible:translate-y-0 focus-visible:opacity-100"
            >
              START
              <ArrowRight size={14} className="ml-1 inline-block" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
