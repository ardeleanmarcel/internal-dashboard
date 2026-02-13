import { ProjectStatus } from "@/types/project";

const styles: Record<ProjectStatus, string> = {
  Active: "bg-green-100 text-green-800",
  "On Hold": "bg-yellow-100 text-yellow-800",
  Completed: "bg-blue-100 text-blue-800",
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
}
