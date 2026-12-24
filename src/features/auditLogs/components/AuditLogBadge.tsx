import { AuditLogAction, AuditLogCategory } from "../types/auditLog.types";


interface AuditLogBadgeProps {
  value: AuditLogAction | AuditLogCategory;
}

const styles: Record<string, string> = {
  CREATE: "bg-emerald-50 text-emerald-700",
  UPDATE: "bg-amber-50 text-amber-700",
  DELETE: "bg-red-50 text-red-700",
  SET_IMMUTABLE: "bg-purple-50 text-purple-700",
  SEED_DATA: "bg-indigo-50 text-indigo-700",

  DIPLOMA: "bg-blue-50 text-blue-700",
  EXAM: "bg-cyan-50 text-cyan-700",
  QUESTION: "bg-violet-50 text-violet-700",
  USER: "bg-orange-50 text-orange-700",
  SYSTEM: "bg-gray-100 text-gray-700",
};

export default function AuditLogBadge({ value }: AuditLogBadgeProps) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold ${
        styles[value] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
}
