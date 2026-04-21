import { View } from "@/src/libs/types";
import { ChevronRight } from "lucide-react";
import { useContext } from "react";
import { ViewContext } from "./providers/ViewProvider";
import { clearCookies } from "@/src/libs/cookiesServer";
import { useRouter } from "next/navigation";

interface AsideProps {
  views: View[];
}

export default function Aside({ views }: AsideProps) {
  const contextView = useContext(ViewContext);

  if (!contextView) {
    throw new Error("Contextos necesarios no disponibles");
  }
  const { activeView, setActiveView } = contextView;
  const router = useRouter();

  const handleCloseSession = async () => {
    await clearCookies();
    router.push("/login");
  };

  return (
    <aside
      className="w-64 h-[calc(100vh-1rem)] my-2 ml-2 
  bg-card border border-muted/50 rounded-3xl shadow-2xl 
  flex flex-col p-6"
    >
      {/* Header */}
      <div className="mb-8 pb-4 border-b border-muted">
        <h2 className="text-md text-center font-semibold text-muted-foreground uppercase tracking-widest">
          Navegación
        </h2>
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-2">
        {views.map((view) => {
          const isActive = activeView === view.id;

          return (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`
              group w-full flex items-center justify-between px-4 py-2.5 rounded-xl 
              text-sm transition-all duration-200

              ${
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }
            `}
            >
              {/* Label */}
              <span className="font-medium tracking-wide">{view.label}</span>

              {/* Arrow */}
              <ChevronRight
                size={16}
                className={`
                transition-all duration-200

                ${
                  isActive
                    ? "opacity-100 translate-x-1"
                    : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-accent"
                }
              `}
              />
            </button>
          );
        })}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer */}
      <div className=" flex flex-col space-y-3 pt-4 border-t border-muted">
        <p className="text-xs text-muted-foreground text-center">
          Panel de control
        </p>
        <button
          className="bg-muted hover:bg-muted-foreground mx-auto text-highlight 
          rounded-2xl px-2 py-1 items-center justify-center text-sm cursor-pointer"
          onClick={async () => {
            await handleCloseSession();
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
