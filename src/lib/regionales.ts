export const REGIONALES = [
  "Antioquia",
  "Caribe",
  "Pacífico",
  "Andina",
  "Orinoquía",
  "Amazonía",
  "Bogotá",
  "Eje Cafetero",
] as const;

export type Regional = (typeof REGIONALES)[number];
