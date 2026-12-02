import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { background: "var(--color-background)", surface: "var(--color-surface)", surfaceMuted: "var(--color-surfaceMuted)", text: "var(--color-text)", textMuted: "var(--color-textMuted)", primary: "var(--color-primary)", onPrimary: "var(--color-onPrimary)", accent: "var(--color-accent)", border: "var(--color-border)", focus: "var(--color-focus)", success: "var(--color-success)", warning: "var(--color-warning)", danger: "var(--color-danger)" } } },
  plugins: []
};
export default config;
