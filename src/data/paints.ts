export const PAINTS = [
  { id: "black", hex: "#141414" },
  { id: "burnt-sienna", hex: "#7a3418" },
  { id: "cobalt", hex: "#1f4ed8" },
  { id: "crimson", hex: "#c81e3a" },
  { id: "forest-green", hex: "#1f6b3a" },
  { id: "grey", hex: "#8b909a" },
  { id: "lime", hex: "#b6e632" },
  { id: "orange", hex: "#f97316" },
  { id: "pink", hex: "#f472b6" },
  { id: "purple", hex: "#7c3aed" },
  { id: "saffron", hex: "#f5c542" },
  { id: "sky-blue", hex: "#67c7f5" },
  { id: "titanium-white", hex: "#f5f5f2" },
] as const;

export type PaintId = (typeof PAINTS)[number]["id"];
