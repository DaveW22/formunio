# Formunio design language

`brand.ts` is the single editable source of truth for the product name, Cynevor attribution, palettes, typography, spacing, motion, recurring copy, metadata, and links. Update its values first when rebranding. CSS variables in `src/app/globals.css` mirror the palette and are consumed by components and Tailwind.

The supplied visual reference is documented in [`mockup-reference.md`](./mockup-reference.md). Treat it as the product’s visual memory: use the same tone, palette, layout rhythm, mobile navigation model, and copy style for future Formunio prompts.

Replace logo/icon references in `src/design-language/assets/` and update `brand.ts`. Platform icons are not regenerated automatically: when assets are added, update the manifest and run the deployment asset check described in the main README.

## Rebrand checklist

Edit the grouped configuration in `brand.ts` for copy, colors, typography, density, motion and metadata. Replace logo, icon and social artwork in `assets/`. Then run `npm run typecheck`, `npm run lint`, and `npm run build`. Review both light and system dark appearance; the app follows `prefers-color-scheme` and does not expose an in-app theme switch until all screens are ready.

Use semantic classes such as `bg-background`, `bg-surface`, `text-text`, `text-textMuted`, `bg-primary`, `text-onPrimary`, `border-border`, `bg-surfaceMuted`, and `text-accent` rather than raw hex colors in pages.
