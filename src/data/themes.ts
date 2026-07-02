export type ThemeName =
  | "midnight"
  | "ghost"
  | "matrix"
  | "rose"
  | "ocean"
  | "catppuccin"
  | "nord";

export interface ThemeDefinition {
  name: ThemeName;
  label: string;
  swatch: string;
  vars: Record<string, string>;
  effects?: {
    scanlines?: boolean;
    phosphorGlow?: boolean;
  };
}

const baseVars = (bg: string, primary: string, accent: string) => ({
  "--bg-primary": bg,
  "--bg-secondary": adjustBrightness(bg, 8),
  "--bg-tertiary": adjustBrightness(bg, 14),
  "--text-primary": primary,
  "--text-secondary": adjustOpacity(primary, 0.65),
  "--text-accent": accent,
  "--border-color": adjustOpacity(primary, 0.12),
  "--cursor-color": accent,
  "--glow": accent,
});

function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + amount);
  const g = Math.min(255, ((num >> 8) & 0xff) + amount);
  const b = Math.min(255, (num & 0xff) + amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function adjustOpacity(hex: string, opacity: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

export const themes: ThemeDefinition[] = [
  {
    name: "midnight",
    label: "Midnight",
    swatch: "#A855F7",
    vars: baseVars("#0D0D0D", "#E2E8F0", "#A855F7"),
  },
  {
    name: "ghost",
    label: "Ghost",
    swatch: "#6366F1",
    vars: {
      ...baseVars("#F8F8F8", "#111111", "#6366F1"),
      "--bg-secondary": "#FFFFFF",
      "--bg-tertiary": "#F0F0F0",
      "--border-color": "rgba(17, 17, 17, 0.1)",
    },
  },
  {
    name: "matrix",
    label: "Matrix",
    swatch: "#00FF41",
    vars: baseVars("#0A0F0A", "#00FF41", "#39FF14"),
    effects: { scanlines: true, phosphorGlow: true },
  },
  {
    name: "rose",
    label: "Rose",
    swatch: "#FB7185",
    vars: baseVars("#0F0A0A", "#FDA4AF", "#FB7185"),
  },
  {
    name: "ocean",
    label: "Ocean",
    swatch: "#22D3EE",
    vars: baseVars("#050F14", "#67E8F9", "#22D3EE"),
  },
  {
    name: "catppuccin",
    label: "Catppuccin",
    swatch: "#CBA6F7",
    vars: baseVars("#1E1E2E", "#CDD6F4", "#CBA6F7"),
  },
  {
    name: "nord",
    label: "Nord",
    swatch: "#88C0D0",
    vars: baseVars("#2E3440", "#ECEFF4", "#88C0D0"),
  },
];

export const defaultTheme: ThemeName = "midnight";

export function getTheme(name: ThemeName): ThemeDefinition {
  return themes.find((t) => t.name === name) ?? themes[0];
}
