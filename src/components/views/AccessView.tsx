import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import CameraInput from "../CameraInput";
import { Check } from "lucide-react";

export function AccessView() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("Debe usarse dentro de AuthProvider");
  }

  const { user } = context;

  // Estados para las dos imágenes
  const [fotoPerson, setFotoPerson] = useState<string | null>(null);
  const [fotoIdentificacion, setFotoIdentificacion] = useState<string | null>(
    null,
  );

  // Manejar submit del formulario
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fotoPerson) {
      alert("Por favor captura la foto de la persona");
      return;
    }

    if (!fotoIdentificacion) {
      alert("Por favor captura la foto de la identificación");
      return;
    }

    // Aquí puedes enviar las datos y fotos al backend
    const formData = new FormData();
    formData.append(
      "nombre",
      (e.currentTarget.elements.namedItem("nombre") as HTMLInputElement)
        ?.value || "",
    );
    formData.append(
      "empresa",
      (e.currentTarget.elements.namedItem("empresa") as HTMLInputElement)
        ?.value || "",
    );
    formData.append(
      "piso",
      (e.currentTarget.elements.namedItem("piso") as HTMLInputElement)?.value ||
        "",
    );
    formData.append(
      "numeroIngreso",
      (e.currentTarget.elements.namedItem("numeroIngreso") as HTMLInputElement)
        ?.value || "",
    );
    formData.append(
      "motivo",
      (e.currentTarget.elements.namedItem("motivo") as HTMLSelectElement)
        ?.value || "",
    );
    formData.append("fotoPerson", fotoPerson);
    formData.append("fotoIdentificacion", fotoIdentificacion);

    console.log("📤 Enviando datos:", {
      fotoPerson: fotoPerson.substring(0, 50) + "...",
      fotoIdentificacion: fotoIdentificacion.substring(0, 50) + "...",
    });

    // TODO: Enviar al backend con fetch o axios
    // const response = await fetch("/api/acceso", { method: "POST", body: formData });
  };

  return (
    <div className="p-6 text-foreground">
      {/*HEADER*/}
      <div className="mb-6 pb-4 border-b border-muted flex items-center justify-between">
        {/* Left */}
        <div>
          <h2 className="text-xl font-semibold tracking-wide">
            Registro de accesos
          </h2>

          <p className="text-sm text-muted-foreground">
            Bienvenido,{" "}
            <span className="text-primary font-medium">{user.name}</span>
          </p>
        </div>

        {/* Right */}
        <button className="btn btn-primary">Dar salida</button>
      </div>

      {/* CARD */}
      <div className="bg-card border border-muted/50 rounded-2xl shadow-xl p-6 ">
        <form onSubmit={handleSubmit} className="flex gap-6">
          <div className="w-4/6">
            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre */}
              <div>
                <label className="text-sm text-muted-foreground">
                  Nombre del visitante
                </label>
                <input
                  type="text"
                  name="nombre"
                  placeholder="Nombre completo"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
                border border-muted-foreground/20 
                text-foreground placeholder-muted-foreground/50
                focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>

              {/* Empresa */}
              <div>
                <label className="text-sm text-muted-foreground">Empresa</label>
                <input
                  type="text"
                  name="empresa"
                  placeholder="Ej. Favier"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
                border border-muted-foreground/20 
                text-foreground placeholder-muted-foreground/50
                focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>

              {/* Piso */}
              <div>
                <label className="text-sm text-muted-foreground">Piso</label>
                <input
                  type="text"
                  name="piso"
                  placeholder="Ej. 3"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
                border border-muted-foreground/20 
                text-foreground placeholder-muted-foreground/50
                focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>

              {/* Número ingreso */}
              <div>
                <label className="text-sm text-muted-foreground">
                  Número de ingreso
                </label>
                <input
                  type="number"
                  name="numeroIngreso"
                  placeholder="Ej. 123"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
                border border-muted-foreground/20 
                text-foreground placeholder-muted-foreground/50
                focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>

              {/* Razón */}
              <div className="md:col-span-2">
                <label className="text-sm text-muted-foreground">Motivo</label>
                <select
                  name="motivo"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-lg bg-muted 
                border border-muted-foreground/20 
                text-foreground
                focus:outline-none focus:ring-2 focus:ring-primary transition"
                >
                  <option value="">Seleccionar motivo</option>
                  <option value="visita">Visita</option>
                  <option value="entrevista">Entrevista</option>
                  <option value="reunion">Reunión</option>
                </select>
              </div>
            </div>

            {/* ACTION */}
            <div className="pt-4 border-t border-muted flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 rounded-lg 
              bg-primary text-white font-medium
              hover:bg-primary-hover transition"
              >
                Registrar acceso
              </button>
            </div>
          </div>

          {/* FOTOS */}
          <div className="w-2/6">
            <div className="space-y-6">
              {/* Foto Persona */}
              <div>
                <CameraInput
                  label="Fotografía de la persona"
                  onPhotoCapture={setFotoPerson}
                />
                {fotoPerson && (
                  <p className="text-xs text-green-600 mt-2">
                    <Check width={32} height={32}/>
                  </p>
                )}
              </div>

              {/* Foto Identificación */}
              <div>
                <CameraInput
                  label="Fotografía de identificación"
                  onPhotoCapture={setFotoIdentificacion}
                />
                {fotoIdentificacion && (
                  <p className="text-xs text-green-600 mt-2">
                    ✅ Foto capturada
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
