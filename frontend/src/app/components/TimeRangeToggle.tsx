import { cn } from "./ui/utils";

interface TimeRangeToggleProps {
  value: "daily" | "weekly" | "monthly";
  onChange: (value: "daily" | "weekly" | "monthly") => void;
}

export function TimeRangeToggle({
  value,
  onChange,
}: TimeRangeToggleProps) {
  const options = [
    { label: "日別", value: "daily" as const },
    { label: "週別", value: "weekly" as const },
    { label: "月別", value: "monthly" as const },
  ];

  return (
    <div className="inline-flex rounded-lg bg-gray-100 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-md px-4 py-2 text-sm font-medium transition-all",
            value === option.value
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-600 hover:text-gray-900",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
