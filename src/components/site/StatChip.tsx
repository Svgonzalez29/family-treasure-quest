import type { LucideIcon } from "lucide-react";

export function StatChip({
  icon: Icon, label, value, tint = "cream",
}: { icon: LucideIcon; label: string; value: string; tint?: "cream" | "coral" | "sun" | "ink" }) {
  const map = {
    cream: "bg-card text-foreground",
    coral: "bg-gradient-coral text-primary-foreground",
    sun: "bg-gradient-sun text-ink",
    ink: "bg-gradient-ink text-cream",
  } as const;
  return (
    <div className={`rounded-2xl p-4 shadow-card hover-lift ${map[tint]}`}>
      <div className="flex items-center justify-between">
        <Icon className="w-5 h-5 opacity-90" />
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">{label}</span>
      </div>
      <div className="mt-2 text-2xl font-extrabold">{value}</div>
    </div>
  );
}
