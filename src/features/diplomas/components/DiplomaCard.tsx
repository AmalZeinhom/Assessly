import Image from "next/image";

interface DiplomaCardProps {
  title: string;
  description: string;
  thumbnail: string;
}

export default function DiplomaCard({
  title,
  description,
  thumbnail,
}: DiplomaCardProps) {
  return (
    <article className="group overflow-hidden shadow-sm">
      <div className="relative aspect-3/4 cursor-pointer">
        <Image
          src={thumbnail}
          alt={title}
          fill
          // sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center"
        />

        <div
          className="
            absolute inset-x-2.5 bottom-2.5
            h-24.5 max-h-[calc(100%-20px)]
            bg-blue-600/60
            p-4
            flex flex-col gap-1
            transition-all duration-300
            group-hover:h-[40%]
          "
        >
          <h3 className="font-semibold text-surface">{title}</h3>

          <p className="line-clamp-2 text-xs text-gray-300 group-hover:line-clamp-none">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
