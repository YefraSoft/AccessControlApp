"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/src/components/providers/AuthProvider";
import { User } from "@/src/libs/types";
import { loginAction } from "@/src/libs/cookiesServer";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function LoginPage() {
  const context = useContext(AuthContext);
  const router = useRouter();

  if (!context) {
    throw new Error("AuthContext debe usarse dentro de AuthProvider");
  }
  const { setUser } = context;
  const [name, setName] = useState("");
  const [pass, setPassword] = useState("");

  const handleLogin = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const newUser: User = {
      name: name,
      role: "ADMIN",
    };
    setUser(newUser);
    await loginAction(newUser);
    router.push("/dashboard");
  };

  return (
    <div className="flex items-center justify-center bg-background mt-24 md:mt-5">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl shadow-2xl p-8 border border-muted/50 bg-card backdrop-blur-sm">
          {/* Header */}
          <div className="mb-2 text-center">
            <div
              className="w-1/2 h-1/2 pb-3 mx-auto rounded-full 
          bg-linear-to-br from-primary to-primary-hover 
          flex flex-col items-center justify-center 
          text-foreground shadow-lg"
            >
              <div className="flex items-center -translate-y-7">
                <p
                  className={
                    "text-9xl font-extrabold -scale-x-100 translate-x-1.5 " + cinzel.className
                  }
                >
                  F
                </p>
                <p className={"text-9xl font-extrabold -translate-x-1.5 " + cinzel.className}>
                  F
                </p>
              </div>

              <div className="-translate-y-7">
                <p className="text-xs tracking-widest uppercase text-accent mt-1">
                  Sistema de Control
                </p>

                <p
                  className={
                    "text-xl font-bold tracking-widest text-accent " +
                    cinzel.className
                  }
                >
                  F A V I E R
                </p>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="mb-2 text-center">
            <h1 className="text-2xl font-bold text-foreground">Bienvenido</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Inicia sesión para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-2">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Usuario
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted 
              border border-muted-foreground/20 
              text-foreground placeholder-muted-foreground/50
              focus:outline-none focus:ring-2 focus:ring-primary transition"
                placeholder="Usuario"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={pass}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted 
              border border-muted-foreground/20 
              text-foreground placeholder-muted-foreground/50
              focus:outline-none focus:ring-2 focus:ring-primary transition"
                placeholder="••••••••"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg 
            bg-linear-to-r from-primary to-primary-hover 
            text-white font-semibold 
            hover:opacity-90 active:scale-[0.98] 
            transition-all duration-150 mt-2"
            >
              Iniciar Sesión
            </button>
          </form>

          {/* Divider */}
          <div className="my-2 flex items-center gap-3">
            <div className="flex-1 h-px bg-muted"></div>
            <p className="text-xs text-muted-foreground">o</p>
            <div className="flex-1 h-px bg-muted"></div>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-primary hover:text-accent cursor-pointer font-semibold transition">
            Solicitar acceso
          </p>
        </div>

        {/* Bottom */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          © 2026 FAVIER. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}
