import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ChallengeCard } from "@/components/site/ChallengeCard";
import { StatChip } from "@/components/site/StatChip";
import family from "@/assets/family.png";
import { fmt } from "@/lib/fmt";
import { Trophy, Coins, Flame, Sparkles, ArrowRight, MapPin, Heart, MessageCircle, Share2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Búsqueda del Tesoro Familiar — Las recetas que unen corazones" },
      { name: "description", content: "Una aventura familiar interactiva: retos, mapa del tesoro y recetas para unir corazones." },
      { property: "og:title", content: "La Búsqueda del Tesoro Familiar" },
      { property: "og:description", content: "Las recetas que unen corazones. Vive la aventura en familia." },
    ],
  }),
  component: Home,
});

const regionales = [
  { name: "Antioquia", points: 18420, rank: 1, emoji: "🥇" },
  { name: "Caribe", points: 17310, rank: 2, emoji: "🥈" },
  { name: "Pacífico", points: 16240, rank: 3, emoji: "🥉" },
  { name: "Andina", points: 15110, rank: 4, emoji: "✨" },
  { name: "Orinoquía", points: 13880, rank: 5, emoji: "✨" },
];

function Home() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-hero shadow-glow px-6 sm:px-10 py-12 sm:py-16 grain">
          <div className="absolute inset-0 pointer-events-none">
            <div className="blob w-72 h-72 top-10 left-10 bg-sunny" />
            <div className="blob w-80 h-80 bottom-0 right-10 bg-rose" />
          </div>

          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div className="text-cream animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-xs font-semibold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" /> Temporada 1 · ¡Empezó la aventura!
              </div>
              <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] text-balance">
                La búsqueda del<br />
                <span className="bg-gradient-to-r from-sunny via-cream to-sunny bg-clip-text text-transparent">tesoro familiar</span>
              </h1>
              <p className="mt-5 text-lg sm:text-xl opacity-95 max-w-xl text-balance">
                Las recetas que unen corazones. Cocinen, jueguen y descubran juntos los tesoros que solo se encuentran en familia.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/login" className="group inline-flex items-center gap-2 bg-cream text-ink font-extrabold text-base px-6 py-3.5 rounded-full shadow-glow hover:scale-105 transition animate-pulse-glow">
                  Comenzar aventura
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </Link>
                <Link to="/mapa" className="inline-flex items-center gap-2 glass-dark text-cream font-bold px-5 py-3.5 rounded-full hover:bg-white/10 transition">
                  Ver el mapa <MapPin className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
                <MiniStat value="12K+" label="Familias" />
                <MiniStat value="38" label="Retos" />
                <MiniStat value="9" label="Mundos" />
              </div>
            </div>

            {/* Family illustration */}
            <div className="relative h-[360px] sm:h-[460px] flex items-center justify-center">
              <div className="absolute w-80 h-80 rounded-full bg-sunny/40 blur-3xl" />
              <img
                src={family}
                alt="Familia abrazada sosteniendo la llave del tesoro"
                className="relative w-[320px] sm:w-[420px] drop-shadow-2xl animate-float"
                width={1280}
                height={1024}
              />
              <div className="absolute top-6 right-2 sm:right-10 glass rounded-2xl px-3 py-2 shadow-soft animate-pop">
                <div className="text-[10px] uppercase font-bold tracking-wider text-coral">En familia</div>
                <div className="text-sm font-bold">¡Subieron de nivel juntos! 🎉</div>
              </div>
              <div className="absolute bottom-10 left-0 sm:left-4 glass rounded-2xl px-3 py-2 shadow-soft animate-pop" style={{ animationDelay: "0.3s" }}>
                <div className="text-sm font-bold">+250 monedas 🪙</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="mx-auto max-w-7xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatChip icon={Trophy} label="Posición" value="#3" tint="coral" />
        <StatChip icon={Coins} label="Monedas" value="1,240" tint="sun" />
        <StatChip icon={Flame} label="Racha" value="7 días" tint="ink" />
        <StatChip icon={Sparkles} label="Insignias" value="14" />
      </section>

      {/* RETOS */}
      <section className="mx-auto max-w-7xl mt-14">
        <SectionHeader
          eyebrow="Retos activos"
          title="Hoy hay tesoros por descubrir, juntos"
          action={<Link to="/retos" className="text-sm font-bold text-coral inline-flex items-center gap-1 hover:gap-2 transition-all">Ver todos <ArrowRight className="w-4 h-4" /></Link>}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ChallengeCard emoji="🍳" title="Desayuno en familia" subtitle="Sorprendan a alguien preparándole el desayuno" difficulty="Fácil" points={120} progress={65} tint="sun" image="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" />
          <ChallengeCard emoji="🤝" title="Manos a la obra" subtitle="Cocinen un plato entre todos, sin celulares" difficulty="Medio" points={250} progress={30} tint="coral" image="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&q=80" />
          <ChallencardWrapper />
          <ChallengeCard emoji="🌶️" title="Receta de la abuela" subtitle="Revivan juntos la receta secreta familiar" difficulty="Épico" points={500} progress={15} tint="ink" image="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" />
          <ChallengeCard emoji="🗺️" title="Exploren un mundo" subtitle="Desbloqueen juntos el restaurante de la isla dorada" difficulty="Medio" points={300} progress={45} tint="sun" image="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" />
          <ChallengeCard emoji="📸" title="Foto familiar" subtitle="Compartan una foto en el muro familiar" difficulty="Fácil" points={100} progress={50} tint="coral" image="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&q=80" />
        </div>
      </section>

      {/* RANKING + FEED */}
      <section className="mx-auto max-w-7xl mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-6">
        {/* Ranking */}
        <div className="rounded-3xl bg-card shadow-card p-6 sm:p-8">
          <SectionHeader eyebrow="Ranking regional" title="Las regionales que más brillan" />
          <ol className="space-y-3">
            {regionales.map((r) => (
              <li key={r.name} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-secondary/60 transition group">
                <div className={`w-11 h-11 rounded-2xl grid place-items-center font-black text-lg shadow-soft ${r.rank === 1 ? "bg-gradient-sun text-ink" : r.rank === 2 ? "bg-gradient-coral text-primary-foreground" : "bg-cream text-ink"}`}>
                  {r.rank}
                </div>
                <div className="flex-1">
                  <div className="font-bold">{r.name}</div>
                  <div className="h-1.5 rounded-full bg-secondary mt-1.5 overflow-hidden">
                    <div className="h-full bg-gradient-coral rounded-full" style={{ width: `${(r.points / 18420) * 100}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl">{r.emoji}</div>
                  <div className="text-xs font-bold text-muted-foreground">{fmt(r.points)} pts</div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Feed social */}
        <div className="rounded-3xl bg-gradient-ink text-cream shadow-card p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-60 h-60 bg-coral/40 blur-3xl rounded-full" />
          <SectionHeader eyebrow="Muro familiar" title="Lo que pasa en la comunidad" tone="dark" />
          <div className="space-y-4 relative">
            <FeedPost name="Los Ramírez" region="Antioquia" emoji="🥘" text="Cocinamos juntos la receta secreta y volamos al podio." likes={128} />
            <FeedPost name="Los Salazar" region="Caribe" emoji="👨‍👩‍👧" text="Mis hijos y yo completamos el reto. ¡Foto épica en familia!" likes={92} />
            <FeedPost name="Los Cardona" region="Andina" emoji="💛" text="La carta de mi hija me sacó lágrimas. Gracias por unirnos." likes={211} />
          </div>
        </div>
      </section>

      {/* MAPA TEASER */}
      <section className="mx-auto max-w-7xl mt-14">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-sun shadow-card p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink text-cream text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" /> Mapa del tesoro
            </div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-black text-ink text-balance">Mundos llenos de sabor para descubrir en familia</h2>
            <p className="mt-4 text-ink/80 text-lg max-w-md">Visiten restaurantes temáticos, abran cofres, descubran recompensas y avancen estación tras estación, juntos.</p>
            <Link to="/mapa" className="mt-6 inline-flex items-center gap-2 bg-ink text-cream font-extrabold px-6 py-3.5 rounded-full shadow-soft hover:scale-105 transition">
              Explorar el mapa <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-ink/10 overflow-hidden shadow-soft relative">
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-3">
                {["🏝️","🍕","🎂","🍣","🏔️","🍩","🌮","🍜","🏆"].map((e, i) => (
                  <div key={i} className={`rounded-2xl grid place-items-center text-3xl ${i % 2 ? "bg-cream" : "bg-coral/80 text-cream"} shadow-soft hover-lift`}>
                    {e}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-cream rounded-2xl px-4 py-3 shadow-glow animate-pop">
              <div className="text-[10px] font-bold uppercase text-coral">Próximo cofre</div>
              <div className="font-extrabold">en 2h 14m 🪙</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl mt-16 text-center text-xs text-muted-foreground">
        Hecho con 💛 para las familias · Temporada 1
      </footer>
    </Layout>
  );
}

function ChallencardWrapper() {
  return <ChallengeCard emoji="💌" title="Carta al corazón" subtitle="Escríbele algo lindo a alguien de tu familia" difficulty="Fácil" points={150} progress={80} tint="rose" image="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&q=80" />;
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-dark rounded-2xl px-3 py-2.5">
      <div className="text-2xl font-black">{value}</div>
      <div className="text-[10px] uppercase tracking-wider font-bold opacity-80">{label}</div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, action, tone = "light" }: { eyebrow: string; title: string; action?: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        <div className={`text-xs font-bold uppercase tracking-[0.18em] ${tone === "dark" ? "text-sunny" : "text-coral"}`}>{eyebrow}</div>
        <h2 className="text-2xl sm:text-3xl font-black mt-1 text-balance">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function FeedPost({ name, region, emoji, text, likes }: { name: string; region: string; emoji: string; text: string; likes: number }) {
  return (
    <div className="glass-dark rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-coral grid place-items-center text-xl shadow-soft">{emoji}</div>
        <div className="flex-1">
          <div className="font-bold text-sm">{name}</div>
          <div className="text-[11px] opacity-70">{region}</div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">hace 2h</span>
      </div>
      <p className="mt-2 text-sm opacity-95">{text}</p>
      <div className="mt-3 flex items-center gap-4 text-xs font-semibold opacity-90">
        <button className="inline-flex items-center gap-1 hover:text-coral transition"><Heart className="w-4 h-4" /> {likes}</button>
        <button className="inline-flex items-center gap-1 hover:text-sunny transition"><MessageCircle className="w-4 h-4" /> 12</button>
        <button className="inline-flex items-center gap-1 hover:text-sunny transition"><Share2 className="w-4 h-4" /> Compartir</button>
      </div>
    </div>
  );
}
