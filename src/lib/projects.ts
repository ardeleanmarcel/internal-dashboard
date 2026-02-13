import projectsData from "@/data/projects.json";
import { Project, ProjectStatus } from "@/types/project";

const projects: Project[] = projectsData as Project[];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function filterProjects(
  projects: Project[],
  searchTerm: string,
  selectedStatuses: ProjectStatus[]
): Project[] {
  return projects.filter((project) => {
    const matchesSearch =
      searchTerm === "" ||
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(project.status);

    return matchesSearch && matchesStatus;
  });
}
