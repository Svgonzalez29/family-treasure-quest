import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { StatChip } from "@/components/site/StatChip";
import { Coins, Trophy, Flame, Sparkles, Heart } from "lucide-react";
import family from "@/assets/family.png";

export const Route = createFileRoute("/familia")({
  head: () => ({
    meta: [
      { title: "Mi familia — Tesoro Familiar" },
      { name: "description", content: "Perfil de familia, progreso, insignias, miembros y retos activos." },
    ],
  }),
  component: FamiliaPage,
});

const badges = [
  { e: "🥇", n: "Top 3" },
  { e: "🍳", n: "Chef" },
  { e: "🔥", n: "7 días" },
  { e: "💌", n: "Corazón" },
  { e: "🤝", n: "Equipo" },
  { e: "🗺️", n: "Explorador" },
  { e: "🎵", n: "DJ" },
  { e: "🌶️", n: "Picante" },
];

const members = [
  { name: "Abuelo", role: "Abuelo", emoji: "👴", level: 15 },
  { name: "Carlos", role: "Papá", emoji: "👨", level: 12 },
  { name: "Lina", role: "Mamá", emoji: "👩", level: 14 },
  { name: "Mateo", role: "Hijo", emoji: "🧒", level: 9 },
  { name: "Sofi", role: "Hija", emoji: "👧", level: 8 },
  { name: "Abuela", role: "Abuela", emoji: "👵", level: 13 },
];

function FamiliaPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl">
        {/* Profile header */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-ink text-cream p-8 sm:p-10 shadow-glow grain">
          <div className="absolute -right-10 -top-10 w-72 h-72 bg-coral/40 blur-3xl rounded-full" />
          <div className="absolute -left-10 bottom-0 w-64 h-64 bg-sunny/40 blur-3xl rounded-full" />
          <div className="relative grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
            <div className="relative w-28 h-28 rounded-3xl bg-gradient-coral grid place-items-center shadow-glow overflow-hidden">
              <img src={family} alt="" className="w-28 h-28 object-contain" width={1280} height={1024} loading="lazy" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.18em] font-bold text-sunny">Familia · Antioquia</div>
              <h1 className="mt-1 text-4xl sm:text-5xl font-black">Los Ramírez</h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur font-bold">Nivel 14</span>
                <span className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur font-bold">🏆 Top 3</span>
                <span className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur font-bold">🔥 Racha 7</span>
              </div>
            </div>
            <div className="md:text-right">
              <div className="text-xs uppercase tracking-wider font-bold opacity-80">XP a Nivel 15</div>
              <div className="mt-1 h-3 w-56 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full bg-gradient-sun rounded-full" style={{ width: "72%" }} />
              </div>
              <div className="mt-1 text-sm font-extrabold">3,620 / 5,000</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatChip icon={Trophy} label="Posición" value="#3 nacional" tint="coral" />
          <StatChip icon={Coins} label="Monedas" value="1,240" tint="sun" />
          <StatChip icon={Sparkles} label="Ingredientes" value="38" />
          <StatChip icon={Flame} label="Racha" value="7 días" tint="ink" />
        </div>

        {/* Members + Badges */}
        <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
          <div className="rounded-3xl bg-card shadow-card p-6 sm:p-8">
            <h2 className="text-xl font-black mb-5">Miembros</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {members.map((m) => (
                <div key={m.name} className="rounded-2xl p-4 bg-secondary/60 hover-lift">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-coral grid place-items-center text-2xl shadow-soft">{m.emoji}</div>
                  <div className="mt-3 font-extrabold">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.role}</div>
                  <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold bg-card px-2 py-1 rounded-full">
                    <Heart className="w-3 h-3 text-coral" /> Nivel {m.level}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-sun text-ink shadow-card p-6 sm:p-8">
            <h2 className="text-xl font-black mb-5">Insignias</h2>
            <div className="grid grid-cols-4 gap-3">
              {badges.map((b) => (
                <div key={b.n} className="aspect-square rounded-2xl bg-cream grid place-items-center shadow-soft hover-lift">
                  <div className="text-3xl">{b.e}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm font-semibold opacity-90">8 de 24 desbloqueadas. ¡Sigue cocinando!</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
