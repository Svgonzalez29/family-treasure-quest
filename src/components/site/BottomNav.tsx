import { Link } from "@tanstack/react-router";
import { Flame, Map, Trophy, Sparkles, Users } from "lucide-react";

const items = [
  { to: "/", label: "Inicio", icon: Sparkles },
  { to: "/retos", label: "Retos", icon: Flame },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/ranking", label: "Rank", icon: Trophy },
  { to: "/familia", label: "Familia", icon: Users },
] as const;

export function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-50">
      <div className="glass rounded-3xl shadow-glow px-2 py-2 flex items-center justify-between">
        {items.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-2xl text-foreground/70"
            activeProps={{ className: "flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-2xl bg-gradient-coral text-primary-foreground shadow-soft" }}
            activeOptions={{ exact: true }}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
