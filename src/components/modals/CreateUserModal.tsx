"use client";

import { useEffect, useState } from "react";
import { Role } from "@/src/libs/types";

const roles: Role[] = ["ADMIN", "EMPLOYEE", "USER"];

export default function CreateUserModal({ onClose }: { onClose: () => void }) {
  const [role, setRole] = useState<Role>("EMPLOYEE");
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center
      bg-black/60 backdrop-blur-sm"
      onClick={onClose} // 🖱️ cerrar al hacer click fuera
    >
      <div
        className="bg-card border border-muted/50 rounded-2xl 
        w-full max-w-md shadow-2xl p-6 text-foreground"
        onClick={(e) => e.stopPropagation()} // evita cerrar al click interno
      >
        {/* HEADER */}
        <div className="mb-5 pb-3 border-b border-muted">
          <h2 className="text-lg font-semibold tracking-wide">Crear usuario</h2>
          <p className="text-sm text-muted-foreground">
            Registra un nuevo usuario en el sistema
          </p>
        </div>

        {/* FORM */}
        <form className="space-y-4">
          {/* USERNAME */}
          <div>
            <label className="text-sm text-muted-foreground">Usuario</label>
            <input
              type="text"
              className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
              border border-muted-foreground/20 
              text-foreground placeholder-muted-foreground/50
              focus:outline-none focus:ring-2 focus:ring-primary transition"
              placeholder="Nombre de usuario"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-muted-foreground">Contraseña</label>
            <input
              type="password"
              className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
              border border-muted-foreground/20 
              text-foreground placeholder-muted-foreground/50
              focus:outline-none focus:ring-2 focus:ring-primary transition"
              placeholder="••••••••"
            />
          </div>

          {/* ROLE */}
          <div>
            <label className="text-sm text-muted-foreground">Rol</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
        border border-muted-foreground/20 
        text-foreground
        focus:outline-none focus:ring-2 focus:ring-primary 
        transition"
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-2 pt-4 border-t border-muted">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm
              bg-muted text-foreground
              hover:bg-muted-foreground/20 transition"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium
              bg-primary text-white
              hover:bg-primary-hover transition"
            >
              Crear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
