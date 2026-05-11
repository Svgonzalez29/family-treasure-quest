import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import map from "@/assets/treasure-map.jpg";
import { Lock, Sparkles } from "lucide-react";

export const Route = createFileRoute("/mapa")({
  head: () => ({
    meta: [
      { title: "Mapa del Tesoro — Tesoro Familiar" },
      { name: "description", content: "Mapa interactivo con mundos, restaurantes temáticos y cofres por desbloquear." },
    ],
  }),
  component: MapaPage,
});

const worlds = [
  { name: "Isla Sabor", emoji: "🏝️", desc: "Recetas tropicales y cofres dorados", unlocked: true, progress: 80, theme: "bg-gradient-sun" },
  { name: "Pueblo Pizza", emoji: "🍕", desc: "Hornos mágicos y cazas de queso", unlocked: true, progress: 45, theme: "bg-gradient-coral" },
  { name: "Bosque Dulce", emoji: "🎂", desc: "Postres familiares con sorpresa", unlocked: true, progress: 10, theme: "bg-gradient-to-br from-rose to-coral" },
  { name: "Bahía Sushi", emoji: "🍣", desc: "Ingredientes secretos del mar", unlocked: false, progress: 0, theme: "bg-gradient-ink" },
  { name: "Cumbre Picante", emoji: "🌶️", desc: "Retos épicos para valientes", unlocked: false, progress: 0, theme: "bg-gradient-ink" },
  { name: "Estación Final", emoji: "🏆", desc: "El gran tesoro familiar", unlocked: false, progress: 0, theme: "bg-gradient-ink" },
];

function MapaPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-glow">
          <img src={map} alt="Mapa del tesoro" className="w-full h-[340px] sm:h-[460px] object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-cream">
            <div className="text-xs uppercase tracking-[0.18em] font-bold text-sunny">Mapa del Tesoro</div>
            <h1 className="mt-1 text-4xl sm:text-6xl font-black text-balance">9 mundos. Mil sabores.</h1>
            <p className="mt-2 max-w-lg opacity-90">Avanza estación por estación, abre cofres y desbloquea recompensas familiares.</p>
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {worlds.map((w, i) => (
            <article
              key={w.name}
              className={`relative overflow-hidden rounded-3xl p-6 shadow-card hover-lift ${w.theme} ${w.unlocked ? "text-primary-foreground" : "text-cream"} animate-fade-up`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute -right-4 -bottom-4 text-[140px] opacity-25 leading-none">{w.emoji}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">Estación {i + 1}</span>
                {w.unlocked ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/25 px-2 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" /> Abierto
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-black/30 px-2 py-1 rounded-full">
                    <Lock className="w-3 h-3" /> Bloqueado
                  </span>
                )}
              </div>
              <div className="mt-12 relative">
                <h3 className="text-2xl font-black">{w.name}</h3>
                <p className="text-sm opacity-85 mt-1">{w.desc}</p>
                <div className="mt-5 h-2 rounded-full bg-white/25 overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: `${w.progress}%` }} />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-bold opacity-90">{w.progress}%</span>
                  <button disabled={!w.unlocked} className={`text-sm font-extrabold px-4 py-2 rounded-full ${w.unlocked ? "bg-white text-ink hover:scale-105" : "bg-white/20 cursor-not-allowed"} transition`}>
                    {w.unlocked ? "Entrar" : "Pronto"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
