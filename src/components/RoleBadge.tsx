import { Role } from "../libs/types";

export default function RoleBadge({ role }: { role: Role }) {
  const styles = {
    ADMIN: "bg-primary-hover text-highlight",
    USER: "bg-accent text-highlight-foreground",
    EMPLOYEE: "bg-secondary-hover text-highlight",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-semibold ${styles[role as keyof typeof styles]}`}
    >
      {role}
    </span>
  );
}
