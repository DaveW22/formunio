/** The single editing entry point for Formunio's visual identity. */
export const brand = {
  product: { name: "Formunio", shortName: "Formunio", tagline: "Stronger, at your pace.", descriptor: "Strength & wellbeing", parentBrand: "Cynevor", attribution: "by Cynevor", provisionalName: true },
  assets: { logoMark: "/design-language/assets/logo-mark.svg", wordmark: "/design-language/assets/logo-lockup.svg", appIcon: "/design-language/assets/app-icon.svg", favicon: "/design-language/assets/favicon.svg", socialImage: "/design-language/assets/social-card.svg" },
  typography: { families: { body: '"Trebuchet MS", ui-sans-serif, system-ui, sans-serif', display: '"Trebuchet MS", ui-sans-serif, system-ui, sans-serif', mono: "ui-monospace, SFMono-Regular, Menlo, monospace" }, weights: { regular: 400, medium: 500, semibold: 600, bold: 700 }, scale: { xs: "0.75rem", sm: "0.875rem", md: "1rem", lg: "1.125rem", xl: "1.375rem", display: "2.5rem" } },
  primitives: { deepTeal: "#164F4B", tealDark: "#0E3D3A", mutedSage: "#B5CBB7", apricot: "#E6AA86", warmIvory: "#F7F5EF", darkNeutral: "#173B3A", mutedNeutral: "#5C706E", borderNeutral: "#D8DDD2", white: "#FFFFFF" },
  themes: {
    light: { background: "#F7F5EF", surface: "#FFFFFF", surfaceMuted: "#E5EEE2", text: "#173B3A", textMuted: "#5C706E", primary: "#164F4B", onPrimary: "#FFFFFF", accent: "#E6AA86", border: "#D8DDD2", focus: "#B8794D", success: "#397A63", warning: "#9A6B27", danger: "#A44942", chartSeries: ["#164F4B", "#E6AA86", "#8AA78E", "#6A9184"] },
    dark: { background: "#102F2E", surface: "#193F3C", surfaceMuted: "#2B514B", text: "#F7F5EF", textMuted: "#C4D3C8", primary: "#B5CBB7", onPrimary: "#102F2E", accent: "#E6AA86", border: "#52716B", focus: "#F4C9A9", success: "#9AD3B5", warning: "#F2C879", danger: "#F2A6A0", chartSeries: ["#B5CBB7", "#E6AA86", "#F7F5EF", "#8CC6B5"] },
  },
  spacing: { page: "1rem", section: "2.5rem", card: "1.25rem", control: "0.75rem", hairline: "1px" },
  radii: { card: "1.25rem", control: "0.8rem", pill: "999px", phone: "2rem" },
  borders: { subtle: "1px solid var(--color-border)", strong: "1.5px solid var(--color-primary)" },
  shadows: { card: "0 10px 30px rgba(22, 79, 75, 0.06)", popover: "0 18px 50px rgba(16, 47, 46, 0.16)" },
  layout: { contentMax: "78rem", readingMax: "42rem", mobileNavHeight: "4.5rem" },
  controls: { minHeight: "3rem", iconButton: "2.75rem", focusRing: "3px" },
  chart: { series: ["#164F4B", "#E6AA86", "#8AA78E", "#6A9184"], grid: "#D8DDD2" },
  diagrams: { primary: "#164F4B", secondary: "#8AA78E", neutral: "#D8DDD2", outline: "#6A817B" },
  motion: { fast: "150ms", normal: "250ms", easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", reducedMotion: true },
  copy: { principle: "Supportive, neutral, practical, never punitive.", hero: "Stronger, at your pace.", demoLabel: "Demo mode", welcome: "Build strength. Find your rhythm." },
  metadata: { title: "Formunio — Stronger, at your pace.", description: "A friendly fitness and wellbeing companion for building sustainable strength and habits.", themeColor: "#164F4B", socialTitle: "Formunio by Cynevor", socialDescription: "Strength & wellbeing, at your pace." },
  manifest: { display: "standalone" as const, backgroundColor: "#F7F5EF", themeColor: "#164F4B" },
  links: { support: "mailto:hello@cynevor.example", privacy: "/privacy", terms: "/terms", social: "#" },
} as const;
export type Brand = typeof brand;
export type SemanticColor = keyof typeof brand.themes.light;
