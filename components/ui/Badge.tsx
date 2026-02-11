interface BadgeProps {
  label: string;
  status: "pending" | "progress" | "completed";
}

export default function Badge({ label, status }: BadgeProps) {
  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-700",
    progress: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}
    >
      {label}
    </span>
  );
}
