export const REGIONALES = [
  "Sur",
  "Antioquia",
  "Costa",
  "Centro",
] as const;

export type Regional = (typeof REGIONALES)[number];
