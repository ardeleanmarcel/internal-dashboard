import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects";
import StatusBadge from "@/components/StatusBadge";
import BackLink from "@/components/BackLink";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatBudget(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <BackLink />

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="mb-4">
          <h1 className="text-2xl font-semibold text-gray-900 break-words">
            {project.name}
          </h1>
          <p className="text-gray-500 mt-1">{project.client}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-500">Status</span>
            <div className="mt-1">
              <StatusBadge status={project.status} />
            </div>
          </div>

          <div>
            <span className="font-medium text-gray-500">Budget</span>
            <p className="mt-1 text-gray-900">{formatBudget(project.budget)}</p>
          </div>

          <div>
            <span className="font-medium text-gray-500">Start Date</span>
            <p className="mt-1 text-gray-900">
              {formatDate(project.startDate)}
            </p>
          </div>

          <div>
            <span className="font-medium text-gray-500">End Date</span>
            <p className="mt-1 text-gray-900">{formatDate(project.endDate)}</p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <span className="font-medium text-gray-500 text-sm">
            Description
          </span>
          {project.description ? (
            <p className="mt-1 text-sm text-gray-700 leading-relaxed">
              {project.description}
            </p>
          ) : (
            <p className="mt-1 text-sm text-gray-400 italic">
              No description provided.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
