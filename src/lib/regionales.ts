export const REGIONALES = [
  "Centro",
  "Costa",
  "Antioquia",
  "Sur",
  ,
] as const;

export type Regional = (typeof REGIONALES)[number];
