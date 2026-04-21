"use client";

import { useState } from "react";
import CreateUserModal from "../modals/CreateUserModal";
import RoleBadge from "../RoleBadge";

type User = {
  id: number;
  username: string;
  role: "ADMIN" | "USER" | "EMPLOYEE";
};

const mockUsers: User[] = [
  { id: 1, username: "eduardo", role: "ADMIN" },
  { id: 2, username: "juan", role: "USER" },
  { id: 3, username: "ana", role: "EMPLOYEE" },
];

export default function RegisterView() {
  const [users] = useState<User[]>(mockUsers);
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6 text-foreground">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-muted">
        <div>
          <h1 className="text-xl font-semibold tracking-wide">Usuarios</h1>
          <p className="text-sm text-muted-foreground">
            Gestión de usuarios del sistema
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 rounded-xl 
          bg-primary text-white text-sm font-medium
          hover:bg-primary-hover transition-all duration-200
          shadow-md"
        >
          + Crear usuario
        </button>
      </div>

      {/* TABLA */}
      <div className="bg-card border border-muted/50 rounded-2xl shadow-xl overflow-hidden">
        <table className="w-full text-sm">
          {/* HEAD */}
          <thead className="bg-muted text-muted-foreground uppercase text-xs tracking-wider">
            <tr>
              <th className="p-4 text-left">Usuario</th>
              <th className="p-4 text-left">Rol</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-muted/30 
                hover:bg-muted/50 transition-all duration-150"
              >
                {/* USER */}
                <td className="p-4 font-medium tracking-wide">
                  {user.username}
                </td>

                {/* ROLE */}
                <td className="p-4">
                  <RoleBadge role={user.role} />
                </td>

                {/* ACTIONS */}
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      className="px-3 py-1.5 rounded-lg text-xs font-medium
                      bg-muted text-foreground
                      hover:bg-muted-foreground/20 transition"
                    >
                      Editar
                    </button>

                    <button
                      className="px-3 py-1.5 rounded-lg text-xs font-medium
                      bg-primary text-white
                      hover:bg-primary-hover transition"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {open && <CreateUserModal onClose={() => setOpen(false)} />}
    </div>
  );
}
