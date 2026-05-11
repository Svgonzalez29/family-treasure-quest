import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/useSession";
import { toast } from "sonner";
import { Heart, Mail, Lock, Loader2 } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Entrar — Tesoro Familiar" },
      { name: "description", content: "Inicia sesión o registra tu familia para empezar la aventura." },
    ],
  }),
  component: LoginPage,
});

const signupSchema = z.object({
  email: z.string().trim().email("Correo no válido").max(255),
  password: z.string().min(6, "Mínimo 6 caracteres").max(72),
});

function LoginPage() {
  const { user, loading: sessionLoading } = useSession();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!sessionLoading && user) {
      // Decide redirect based on whether family exists
      (async () => {
        const { data } = await supabase.from("families").select("id").eq("user_id", user.id).maybeSingle();
        navigate({ to: data ? "/familia" : "/onboarding" });
      })();
    }
  }, [user, sessionLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const parsed = signupSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErr(parsed.error.issues[0]?.message ?? "Datos no válidos");
      return;
    }
    setSubmitting(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: { emailRedirectTo: `${window.location.origin}/onboarding` },
        });
        if (error) throw error;
        toast.success("¡Cuenta creada! Revisa tu correo para confirmarla.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        toast.success("¡Bienvenidos de vuelta!");
      }
    } catch (e: any) {
      setErr(e?.message ?? "Algo salió mal");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-cream">
        <div className="blob w-[480px] h-[480px] -top-32 -left-24 bg-coral animate-float" />
        <div className="blob w-[520px] h-[520px] top-1/3 -right-32 bg-sunny animate-float-slow" />
        <div className="blob w-[420px] h-[420px] bottom-0 left-1/4 bg-rose opacity-40 animate-float" />
      </div>

      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-3 justify-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-coral grid place-items-center shadow-glow">
            <Heart className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-coral">Tesoro Familiar</div>
            <div className="font-extrabold">Las recetas que unen corazones</div>
          </div>
        </Link>

        <div className="glass rounded-3xl shadow-glow p-7">
          <div className="flex gap-2 p-1 bg-secondary rounded-full mb-6">
            {(["signup", "signin"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-full text-sm font-bold transition ${
                  mode === m ? "bg-gradient-coral text-primary-foreground shadow-soft" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {m === "signup" ? "Registrar familia" : "Iniciar sesión"}
              </button>
            ))}
          </div>

          <h1 className="text-2xl font-black text-balance">
            {mode === "signup" ? "Comienza la aventura familiar" : "¡Hola de nuevo!"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {mode === "signup"
              ? "Crea una cuenta para tu familia. Luego elegirás nombre, regional y miembros."
              : "Entra para seguir cocinando, jugando y sumando puntos."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Correo</span>
              <div className="mt-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-2xl bg-card border border-border focus:border-coral focus:ring-2 focus:ring-coral/30 outline-none transition"
                  placeholder="familia@correo.com"
                  maxLength={255}
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contraseña</span>
              <div className="mt-1 relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-2xl bg-card border border-border focus:border-coral focus:ring-2 focus:ring-coral/30 outline-none transition"
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                  maxLength={72}
                />
              </div>
            </label>

            {err && <div className="text-sm text-destructive font-semibold">{err}</div>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-coral text-primary-foreground font-extrabold py-3.5 rounded-full shadow-glow hover:scale-[1.02] active:scale-[0.99] transition disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === "signup" ? "Crear cuenta familiar" : "Entrar"}
            </button>
          </form>

          <p className="mt-4 text-xs text-center text-muted-foreground">
            Al continuar aceptas la aventura más linda del año 🧡
          </p>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm font-bold text-coral hover:underline">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
