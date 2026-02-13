import { Project } from "@/types/project";
import ProjectRow from "./ProjectRow";

export default function ProjectTable({ projects }: { projects: Project[] }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
      <table className="w-full table-auto">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 text-left text-sm font-medium text-gray-500">
            <th className="py-3 px-4">Project Name</th>
            <th className="py-3 px-4">Client</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Start Date</th>
            <th className="py-3 px-4">End Date</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-700">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
