import { Role, View } from "./types";

export const viewsByRole: Record<Role, View[]> = {
  ADMIN: [
    { id: "access", label: "Accesos" },
    { id: "companies", label: "Empresas" },
    { id: "employees", label: "Empleados" },
  ],
  EMPLOYEE: [{ id: "access", label: "Dashboard" }],
  USER: [
    { id: "employees", label: "Dashboard" },
    { id: "companies", label: "Profile" },
  ],
};

export function getViewsByRole(role: Role): View[] {
  return viewsByRole[role] || [];
}
