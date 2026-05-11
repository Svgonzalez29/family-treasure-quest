import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ChallengeCard } from "@/components/site/ChallengeCard";

export const Route = createFileRoute("/retos")({
  head: () => ({
    meta: [
      { title: "Retos — Tesoro Familiar" },
      { name: "description", content: "Retos diarios, familiares, con mascotas y emocionales para ganar puntos y tesoros." },
    ],
  }),
  component: RetosPage,
});

const tabs = ["Diarios", "Familiares", "Mascotas", "Emocionales", "Rápidos"] as const;

const data = [
  { emoji: "🍳", title: "Desayuno sorpresa", subtitle: "Prepara el desayuno secreto del Zorro Chef", difficulty: "Fácil", points: 120, progress: 65, tint: "sun" },
  { emoji: "🐾", title: "Aventura con tu mascota", subtitle: "Saca a tu peludo y captura 3 momentos", difficulty: "Medio", points: 250, progress: 30, tint: "coral" },
  { emoji: "💌", title: "Carta al corazón", subtitle: "Escríbele algo lindo a alguien de tu familia", difficulty: "Fácil", points: 150, progress: 80, tint: "rose" },
  { emoji: "🌶️", title: "MasterChef en casa", subtitle: "Cocina la receta secreta de la abuela", difficulty: "Épico", points: 500, progress: 15, tint: "ink" },
  { emoji: "🎵", title: "Playlist familiar", subtitle: "Arma la lista perfecta para cenar juntos", difficulty: "Fácil", points: 90, progress: 0, tint: "sun" },
  { emoji: "🧩", title: "Trivia de sabores", subtitle: "5 preguntas, 1 minuto, mucho sabor", difficulty: "Medio", points: 200, progress: 0, tint: "coral" },
  { emoji: "🎨", title: "Dibuja a la familia", subtitle: "Retrato exprés con tu cómplice favorito", difficulty: "Fácil", points: 110, progress: 0, tint: "rose" },
  { emoji: "🏃", title: "Caminata épica", subtitle: "30 minutos juntos, mascotas bienvenidas", difficulty: "Medio", points: 220, progress: 0, tint: "sun" },
  { emoji: "🌙", title: "Noche de gratitud", subtitle: "3 cosas lindas antes de dormir", difficulty: "Fácil", points: 100, progress: 0, tint: "ink" },
] as const;

function RetosPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] bg-gradient-coral p-8 sm:p-10 text-primary-foreground shadow-glow grain relative overflow-hidden">
          <div className="text-xs uppercase tracking-[0.18em] font-bold opacity-90">Retos</div>
          <h1 className="mt-2 text-4xl sm:text-5xl font-black text-balance">Sube de nivel, en familia.</h1>
          <p className="mt-3 max-w-xl opacity-95 text-lg">Cada reto suma puntos, monedas e ingredientes para tu recetario familiar.</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t, i) => (
            <button key={t} className={`px-4 py-2 rounded-full text-sm font-bold transition ${i === 0 ? "bg-ink text-cream shadow-soft" : "bg-card text-foreground/80 hover:bg-secondary"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((c) => (
            <ChallengeCard key={c.title} {...c} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
