import { Link } from "@tanstack/react-router";
import { Flame, Map, Trophy, Sparkles, Users } from "lucide-react";
import mascot from "@/assets/mascot.png";

const nav = [
  { to: "/", label: "Inicio", icon: Sparkles },
  { to: "/retos", label: "Retos", icon: Flame },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/ranking", label: "Ranking", icon: Trophy },
  { to: "/familia", label: "Familia", icon: Users },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-7xl glass rounded-3xl shadow-soft flex items-center justify-between px-4 sm:px-6 py-3">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-coral grid place-items-center shadow-soft overflow-hidden">
            <img src={mascot} alt="" className="w-9 h-9 object-contain -mb-1" />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coral">Tesoro Familiar</div>
            <div className="text-sm font-bold">Las recetas que unen corazones</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="px-3 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-secondary transition flex items-center gap-1.5"
              activeProps={{ className: "px-3 py-2 rounded-full text-sm font-semibold bg-gradient-coral text-primary-foreground shadow-soft flex items-center gap-1.5" }}
              activeOptions={{ exact: true }}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sunny/30 border border-gold/40 text-sm font-bold">
            <span className="text-base">🪙</span> 1,240
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coral/15 border border-coral/30 text-sm font-bold text-coral">
            🔥 7
          </div>
        </div>
      </div>
    </header>
  );
}
