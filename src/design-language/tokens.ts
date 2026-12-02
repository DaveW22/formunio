import { brand, type SemanticColor } from "./brand";

export const semanticColorNames: readonly SemanticColor[] = ["background", "surface", "surfaceMuted", "text", "textMuted", "primary", "onPrimary", "accent", "border", "focus", "success", "warning", "danger"];

export function toCssVariables(theme: typeof brand.themes.light | typeof brand.themes.dark, prefix = "color") {
  return Object.fromEntries(Object.entries(theme).filter(([name]) => name !== "chartSeries").map(([name, value]) => ["--" + prefix + "-" + name, value]));
}

function variableBlock(theme: typeof brand.themes.light | typeof brand.themes.dark) {
  return Object.entries(theme).filter(([name]) => name !== "chartSeries").map(([name, value]) => "--color-" + name + ":" + value + ";").join("");
}

function chartBlock(theme: typeof brand.themes.light | typeof brand.themes.dark) {
  return theme.chartSeries.map((value, index) => "--chart-series-" + (index + 1) + ":" + value + ";").join("");
}

export function createThemeStyles() {
  const diagramBlock = `--diagram-primary:${brand.diagrams.primary};--diagram-secondary:${brand.diagrams.secondary};--diagram-neutral:${brand.diagrams.neutral};--diagram-outline:${brand.diagrams.outline};`;
  return ":root{" + variableBlock(brand.themes.light) + chartBlock(brand.themes.light) + diagramBlock + "--font-body:" + brand.typography.families.body + ";--font-display:" + brand.typography.families.display + ";--motion-fast:" + brand.motion.fast + ";--motion-normal:" + brand.motion.normal + ";--motion-easing:" + brand.motion.easing + ";--layout-content-max:" + brand.layout.contentMax + ";--layout-reading-max:" + brand.layout.readingMax + ";--radius-card:" + brand.radii.card + ";--radius-control:" + brand.radii.control + ";--radius-pill:" + brand.radii.pill + ";--shadow-card:" + brand.shadows.card + ";--shadow-popover:" + brand.shadows.popover + ";}[data-theme=dark]{" + variableBlock(brand.themes.dark) + chartBlock(brand.themes.dark) + diagramBlock + "}";
}

export const tokens = { light: brand.themes.light, dark: brand.themes.dark, cssVariables: toCssVariables(brand.themes.light) };
