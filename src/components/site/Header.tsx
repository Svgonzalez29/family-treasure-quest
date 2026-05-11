import { Link, useNavigate } from "@tanstack/react-router";
import { Flame, Map, Trophy, Sparkles, Users, Heart, LogIn, LogOut } from "lucide-react";
import { useSession } from "@/hooks/useSession";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const nav = [
  { to: "/", label: "Inicio", icon: Sparkles },
  { to: "/retos", label: "Retos", icon: Flame },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/ranking", label: "Ranking", icon: Trophy },
  { to: "/familia", label: "Familia", icon: Users },
] as const;

export function Header() {
  const { user } = useSession();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("¡Hasta pronto!");
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-7xl glass rounded-3xl shadow-soft flex items-center justify-between px-4 sm:px-6 py-3">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-coral grid place-items-center shadow-soft">
            <Heart className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coral">Tesoro Familiar</div>
            <div className="text-sm font-bold hidden sm:block">Las recetas que unen corazones</div>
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
          {user ? (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-sm font-bold hover:bg-secondary transition"
              title="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-coral text-primary-foreground text-sm font-extrabold shadow-soft hover:scale-105 transition"
            >
              <LogIn className="w-4 h-4" />
              <span>Entrar</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

