import { X } from "lucide-react";

type FormErrorProps = {
  message?: string;
};

export default function FormError({ message }: FormErrorProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="
        relative flex min-h-7
        items-center justify-center
        border border-distructive
        bg-red-50 px-3 py-2
        text-center text-xs text-distructive
      "
    >
      <span
        className="absolute -top-2 left-1/2
        flex size-4 -translate-x-1/2
        items-center justify-center
        rounded-full
        border border-distructive
        bg-red-50
  "
      >
        <X className="size-2.5" />
      </span>

      {message}
    </div>
  );
}
