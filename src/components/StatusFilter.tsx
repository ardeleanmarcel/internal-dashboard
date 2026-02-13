import { ProjectStatus } from "@/types/project";

const ALL_STATUSES: ProjectStatus[] = ["Active", "On Hold", "Completed"];

export default function StatusFilter({
  selected,
  onChange,
}: {
  selected: ProjectStatus[];
  onChange: (statuses: ProjectStatus[]) => void;
}) {
  function handleToggle(status: ProjectStatus) {
    if (selected.includes(status)) {
      onChange(selected.filter((s) => s !== status));
    } else {
      onChange([...selected, status]);
    }
  }

  return (
    <fieldset className="flex gap-4 items-center">
      <legend className="text-sm font-medium text-gray-700 mr-2">
        Status:
      </legend>
      {ALL_STATUSES.map((status) => (
        <label key={status} className="flex items-center gap-1.5 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={selected.includes(status)}
            onChange={() => handleToggle(status)}
            className="rounded border-gray-300"
          />
          {status}
        </label>
      ))}
    </fieldset>
  );
}
