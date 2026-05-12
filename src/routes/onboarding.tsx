import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/useSession";
import { REGIONALES } from "@/lib/regionales";
import { syncFamilyToSheet } from "@/lib/sheets.functions";
import { toast } from "sonner";
import { Plus, Trash2, Loader2, Users, MapPin, Heart } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Crea tu familia — Tesoro Familiar" }] }),
  component: OnboardingPage,
});

const ROLE_EMOJI: Record<string, string> = {
  "Papá": "👨", "Mamá": "👩", "Hijo": "🧒", "Hija": "👧",
  "Abuelo": "👴", "Abuela": "👵", "Tío": "🧑", "Tía": "👩",
  "Otro": "🧑",
};
const ROLES = Object.keys(ROLE_EMOJI);

type Member = { name: string; role: string };

const schema = z.object({
  family_name: z.string().trim().min(2, "Mínimo 2 caracteres").max(60),
  regional: z.enum(REGIONALES, { errorMap: () => ({ message: "Elige una regional" }) }),
  members: z.array(z.object({
    name: z.string().trim().min(1, "Nombre requerido").max(40),
    role: z.string().min(1).max(20),
  })).min(1, "Agrega al menos 1 miembro").max(12),
});

function OnboardingPage() {
  const { user, loading } = useSession();
  const navigate = useNavigate();
  const syncFn = useServerFn(syncFamilyToSheet);
  const [familyName, setFamilyName] = useState("");
  const [regional, setRegional] = useState<string>("");
  const [members, setMembers] = useState<Member[]>([{ name: "", role: "Papá" }]);
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  // If family already exists, send them to /familia
  useEffect(() => {
    if (!user) return;
    supabase.from("families").select("id").eq("user_id", user.id).maybeSingle().then(({ data }) => {
      if (data) navigate({ to: "/familia" });
    });
  }, [user, navigate]);

  const addMember = () => setMembers((m) => [...m, { name: "", role: "Hijo" }]);
  const removeMember = (i: number) => setMembers((m) => m.filter((_, idx) => idx !== i));
  const updateMember = (i: number, patch: Partial<Member>) =>
    setMembers((m) => m.map((x, idx) => (idx === i ? { ...x, ...patch } : x)));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const parsed = schema.safeParse({ family_name: familyName, regional, members });
    if (!parsed.success) {
      setErr(parsed.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    if (!user) return;

    setSubmitting(true);
    try {
      const { data: family, error } = await supabase
        .from("families")
        .insert({ user_id: user.id, family_name: parsed.data.family_name, regional: parsed.data.regional })
        .select()
        .single();
      if (error) throw error;

      const rows = parsed.data.members.map((m) => ({
        family_id: family.id,
        name: m.name,
        role: m.role,
        emoji: ROLE_EMOJI[m.role] ?? "🧑",
      }));
      const { error: mErr } = await supabase.from("family_members").insert(rows);
      if (mErr) throw mErr;

      // Sync to Google Sheet (non-blocking for UX, but we await for accurate toast)
      try {
        await syncFn({ data: { familyId: family.id } });
      } catch (syncErr) {
        console.error("Sheet sync failed", syncErr);
      }

      toast.success("¡Familia registrada! 🎉");
      navigate({ to: "/familia" });
    } catch (e: any) {
      setErr(e?.message ?? "No pudimos guardar tu familia");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return <div className="min-h-screen grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-coral" /></div>;
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob w-[420px] h-[420px] -top-20 -left-20 bg-coral animate-float" />
        <div className="blob w-[460px] h-[460px] top-1/2 -right-24 bg-sunny animate-float-slow" />
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-coral grid place-items-center shadow-glow">
            <Heart className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-coral">Paso final</div>
            <div className="font-extrabold text-lg">Cuéntanos quién es tu familia</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-3xl shadow-glow p-7 space-y-6">
          <div>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Nombre de la familia</span>
              <input
                type="text"
                required
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Los Ramírez"
                maxLength={60}
                className="mt-1 w-full px-4 py-3 rounded-2xl bg-card border border-border focus:border-coral focus:ring-2 focus:ring-coral/30 outline-none transition"
              />
            </label>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Regional
            </span>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {REGIONALES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegional(r)}
                  className={`px-3 py-2.5 rounded-2xl text-sm font-bold transition border ${
                    regional === r
                      ? "bg-gradient-coral text-primary-foreground border-transparent shadow-soft"
                      : "bg-card border-border hover:border-coral/40"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Miembros
              </span>
              <button type="button" onClick={addMember} className="inline-flex items-center gap-1 text-sm font-bold text-coral hover:gap-2 transition-all">
                <Plus className="w-4 h-4" /> Agregar
              </button>
            </div>
            <div className="space-y-2">
              {members.map((m, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-2xl bg-card border border-border">
                  <span className="text-2xl pl-1">{ROLE_EMOJI[m.role] ?? "🧑"}</span>
                  <input
                    type="text"
                    required
                    value={m.name}
                    onChange={(e) => updateMember(i, { name: e.target.value })}
                    placeholder="Nombre"
                    maxLength={40}
                    className="flex-1 px-3 py-2 rounded-xl bg-secondary/60 outline-none focus:ring-2 focus:ring-coral/30 transition"
                  />
                  <select
                    value={m.role}
                    onChange={(e) => updateMember(i, { role: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-secondary/60 outline-none font-semibold text-sm"
                  >
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {members.length > 1 && (
                    <button type="button" onClick={() => removeMember(i)} className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {err && <div className="text-sm text-destructive font-semibold">{err}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-coral text-primary-foreground font-extrabold py-3.5 rounded-full shadow-glow hover:scale-[1.02] active:scale-[0.99] transition disabled:opacity-60"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            ¡Empezar la aventura!
          </button>
        </form>
      </div>
    </div>
  );
}
