"use client";

import { useState } from "react";
import { ProjectStatus } from "@/types/project";
import { getAllProjects, filterProjects } from "@/lib/projects";
import SearchInput from "@/components/SearchInput";
import StatusFilter from "@/components/StatusFilter";
import ProjectTable from "@/components/ProjectTable";
import EmptyState from "@/components/EmptyState";

const allProjects = getAllProjects();

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([]);

  const filteredProjects = filterProjects(
    allProjects,
    searchTerm,
    selectedStatuses
  );

  if (allProjects.length === 0) {
    return <EmptyState message="No projects available." />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="w-full sm:max-w-sm">
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
        </div>
        <StatusFilter
          selected={selectedStatuses}
          onChange={setSelectedStatuses}
        />
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState message="No projects match your filters." />
      ) : (
        <ProjectTable projects={filteredProjects} />
      )}
    </div>
  );
}
