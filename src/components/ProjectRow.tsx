import Link from "next/link";
import { Project } from "@/types/project";
import StatusBadge from "./StatusBadge";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="py-3 px-4 max-w-xs">
        <Link
          href={`/projects/${project.id}`}
          className="text-blue-600 hover:underline truncate block"
        >
          {project.name}
        </Link>
      </td>
      <td className="py-3 px-4 max-w-[200px] truncate">{project.client}</td>
      <td className="py-3 px-4">
        <StatusBadge status={project.status} />
      </td>
      <td className="py-3 px-4 whitespace-nowrap">{formatDate(project.startDate)}</td>
      <td className="py-3 px-4 whitespace-nowrap">{formatDate(project.endDate)}</td>
    </tr>
  );
}
