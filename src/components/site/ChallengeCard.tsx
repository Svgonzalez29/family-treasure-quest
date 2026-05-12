import { Play } from "lucide-react";

type Props = {
  emoji: string;
  title: string;
  subtitle: string;
  difficulty: "Fácil" | "Medio" | "Épico";
  points: number;
  progress: number;
  tint?: "coral" | "sun" | "rose" | "ink";
  image?: string;
};

const tints: Record<NonNullable<Props["tint"]>, string> = {
  coral: "bg-gradient-coral text-primary-foreground",
  sun: "bg-gradient-sun text-ink",
  rose: "bg-gradient-to-br from-rose to-coral text-primary-foreground",
  ink: "bg-gradient-ink text-cream",
};

const diffBadge: Record<Props["difficulty"], string> = {
  "Fácil": "bg-sunny/40 text-ink",
  "Medio": "bg-coral/25 text-coral",
  "Épico": "bg-ink text-cream",
};

export function ChallengeCard({ emoji, title, subtitle, difficulty, points, progress, tint = "coral", image }: Props) {
  return (
    <article className={`relative overflow-hidden rounded-3xl shadow-card hover-lift animate-fade-up ${tints[tint]}`}>
      {image && (
        <div className="w-full h-40 overflow-hidden rounded-t-3xl">
          <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )}
      <div className="relative p-5">
      <div className="absolute -right-6 -top-6 text-[120px] leading-none opacity-25 select-none">{emoji}</div>
      <div className="flex items-center justify-between relative">
        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${diffBadge[difficulty]}`}>{difficulty}</span>
        <span className="text-sm font-extrabold bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">+{points} XP</span>
      </div>
      <div className="mt-10 relative">
        <h3 className="text-xl font-extrabold leading-tight">{title}</h3>
        <p className="text-sm opacity-85 mt-1">{subtitle}</p>
      </div>
      <div className="mt-5 relative">
        <div className="h-2 rounded-full bg-white/25 overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${progress}%`, backgroundImage: "linear-gradient(90deg, #fff, #ffe7b3)" }}
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-semibold opacity-90">{progress}% completado</span>
          <button className="inline-flex items-center gap-1.5 bg-white text-ink font-bold text-sm px-4 py-2 rounded-full shadow-soft hover:scale-105 transition">
            <Play className="w-4 h-4 fill-ink" /> Jugar
          </button>
        </div>
      </div>
      </div>
    </article>
  );
}
