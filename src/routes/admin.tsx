import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { exportFamiliesXlsx } from "@/lib/export.functions";
import { toast } from "sonner";
import { Download, FileSpreadsheet, Loader2, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Tesoro Familiar" }] }),
  component: AdminPage,
});

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1mkuyHrfNvpFad3aap7NLkTM5ELKU9zIGvU6-J1uhke0/edit";

function AdminPage() {
  const exportFn = useServerFn(exportFamiliesXlsx);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const res = await exportFn();
      const bin = atob(res.base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(
        `Descargado · ${res.total_families} familias · ${res.total_members} miembros`,
      );
    } catch (e: any) {
      toast.error(e?.message ?? "No pudimos generar el archivo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20 bg-coral animate-float" />
        <div className="blob w-[460px] h-[460px] bottom-0 -right-24 bg-sunny animate-float-slow" />
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-coral">
            Panel del organizador
          </div>
          <h1 className="text-3xl font-black mt-1">Datos del programa</h1>
          <p className="text-muted-foreground mt-2">
            Toda la información de familias registradas, sus regionales y puntajes
            queda guardada y sincronizada.
          </p>
        </div>

        <div className="glass rounded-3xl shadow-glow p-7 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-coral grid place-items-center shadow-soft shrink-0">
              <FileSpreadsheet className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold">Google Sheet en vivo</div>
              <p className="text-sm text-muted-foreground mt-0.5">
                Las familias se escriben en la hoja conectada en tiempo real
                (pestañas <b>Familias</b> y <b>Miembros</b>).
              </p>
              <a
                href={SHEET_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-coral hover:underline"
              >
                Abrir hoja <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary grid place-items-center shrink-0">
              <Download className="w-6 h-6 text-foreground" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold">Descargar Excel (.xlsx)</div>
              <p className="text-sm text-muted-foreground mt-0.5">
                Exporta una copia con todas las familias y miembros.
              </p>
              <button
                onClick={handleDownload}
                disabled={loading}
                className="mt-3 inline-flex items-center gap-2 bg-gradient-coral text-primary-foreground font-extrabold px-5 py-2.5 rounded-full shadow-glow hover:scale-[1.02] active:scale-[0.99] transition disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                Descargar .xlsx
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground text-center">
          Comparte esta página solo con organizadores. Pronto podemos restringirla
          por rol.
        </p>
      </div>
    </div>
  );
}
