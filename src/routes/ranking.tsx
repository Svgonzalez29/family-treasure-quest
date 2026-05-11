import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Trophy, Crown, Medal } from "lucide-react";
import { fmt } from "@/lib/fmt";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking — Tesoro Familiar" },
      { name: "description", content: "Ranking en vivo de regionales y familias top." },
    ],
  }),
  component: RankingPage,
});

const regionales = [
  { name: "Antioquia", points: 18420, families: 412 },
  { name: "Caribe", points: 17310, families: 388 },
  { name: "Pacífico", points: 16240, families: 301 },
  { name: "Andina", points: 15110, families: 276 },
  { name: "Orinoquía", points: 13880, families: 198 },
  { name: "Amazonía", points: 12410, families: 142 },
];

const families = [
  { name: "Los Ramírez", region: "Antioquia", points: 4820, emoji: "🦁" },
  { name: "Los Salazar", region: "Caribe", points: 4510, emoji: "🌊" },
  { name: "Los Cardona", region: "Andina", points: 4280, emoji: "🌄" },
  { name: "Los Mejía", region: "Pacífico", points: 3990, emoji: "🌴" },
  { name: "Los Vargas", region: "Antioquia", points: 3780, emoji: "🔥" },
  { name: "Los Torres", region: "Caribe", points: 3510, emoji: "🐚" },
];

function RankingPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] bg-gradient-sun p-8 sm:p-10 text-ink shadow-glow grain relative overflow-hidden">
          <div className="text-xs uppercase tracking-[0.18em] font-bold">Ranking en vivo</div>
          <h1 className="mt-2 text-4xl sm:text-5xl font-black">Las familias que están encendidas 🔥</h1>
        </div>

        {/* Podium */}
        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 items-end max-w-3xl mx-auto">
          {[
            { ...families[1], place: 2, h: "h-32 sm:h-40", color: "bg-gradient-coral" },
            { ...families[0], place: 1, h: "h-44 sm:h-56", color: "bg-gradient-sun" },
            { ...families[2], place: 3, h: "h-24 sm:h-32", color: "bg-gradient-to-br from-rose to-coral" },
          ].map((f) => (
            <div key={f.place} className="flex flex-col items-center">
              <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl ${f.color} grid place-items-center text-4xl shadow-glow ${f.place === 1 ? "animate-float" : ""}`}>
                {f.emoji}
                {f.place === 1 && <Crown className="absolute -top-5 w-8 h-8 text-gold fill-gold" />}
              </div>
              <div className="mt-3 text-center">
                <div className="font-extrabold text-sm sm:text-base">{f.name}</div>
                <div className="text-xs text-muted-foreground">{f.region}</div>
              </div>
              <div className={`mt-3 w-full ${f.h} rounded-t-3xl ${f.color} shadow-card flex items-start justify-center pt-3`}>
                <div className="bg-white/30 backdrop-blur rounded-full px-3 py-1 text-sm font-black text-cream">
                  {f.points.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-card shadow-card p-6 sm:p-8">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2"><Trophy className="w-5 h-5 text-coral" /> Regionales</h2>
            <ol className="space-y-3">
              {regionales.map((r, i) => (
                <li key={r.name} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-secondary/60 transition">
                  <div className={`w-10 h-10 rounded-2xl grid place-items-center font-black ${i < 3 ? "bg-gradient-coral text-primary-foreground" : "bg-cream"}`}>{i + 1}</div>
                  <div className="flex-1">
                    <div className="font-bold">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.families} familias</div>
                  </div>
                  <div className="text-sm font-extrabold">{r.points.toLocaleString()} pts</div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl bg-card shadow-card p-6 sm:p-8">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2"><Medal className="w-5 h-5 text-coral" /> Familias top</h2>
            <ol className="space-y-3">
              {families.map((f, i) => (
                <li key={f.name} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-secondary/60 transition">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-sun grid place-items-center text-xl">{f.emoji}</div>
                  <div className="flex-1">
                    <div className="font-bold">{f.name}</div>
                    <div className="text-xs text-muted-foreground">{f.region}</div>
                  </div>
                  <div className="text-sm font-extrabold">{f.points.toLocaleString()} pts</div>
                  {i === 0 && <span className="text-lg">🥇</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </Layout>
  );
}
