# Formunio mockup reference

This is the durable design memory extracted from the supplied Formunio mockups. Use it for future design and UI prompts unless the user explicitly asks for a new direction.

## Brand core

- **Name and lockup:** Formunio, with “by Cynevor” as the parent-brand attribution. The descriptor is “Strength & wellbeing”. The name is provisional and must not be presented as legally cleared.
- **Logo language:** a friendly abstract F made from two rounded, sweeping forms. The primary mark uses deep teal over muted sage; the reversed lockup uses warm ivory on deep teal. Keep it soft, compact, and recognisable at small sizes.
- **Hero voice:** “Stronger, at your pace.” Supporting copy should be calm, encouraging, practical, and non-judgmental.
- **Typography:** rounded geometric sans with a warm, approachable personality. Large headings are bold and compact; body copy is dark teal/charcoal with generous line-height. Avoid sharp editorial serifs, condensed type, and overly clinical UI language.

## Palette

| Role | Name | Value | Use |
| --- | --- | --- | --- |
| Primary | Deep Teal | `#164F4B` | Logo, headings, primary actions, navigation bars |
| Support | Muted Sage | `#B5CBB7` | Selected cards, progress fills, soft backgrounds |
| Accent | Apricot | `#E6AA86` | Highlights, small moments of warmth, secondary emphasis |
| Base | Warm Ivory | `#F7F5EF` | App canvas and page backgrounds |

Keep teal dominant, sage supportive, and apricot restrained. Use dark ink derived from teal for readable text, and preserve sufficient contrast for controls and focus states.

## Layout and components

- Design mobile-first, with one-handed controls and generous vertical spacing.
- Use soft rounded cards and controls, thin dark-teal or warm-gray outlines, and restrained shadows.
- Primary buttons are deep teal with warm ivory text; secondary buttons are outlined and transparent/ivory.
- Selected states use sage fills or a sage pill, not aggressive saturated colors.
- Training cards pair a short title, clear time/exercise count, and a simple friendly visual cue (for example a dumbbell).
- Workout logging should make exercise progression obvious: step indicator, simple set table, reps/weight, completion check, and a prominent “Complete set” action.
- Progress is shown across strength, weight, and habits. Strength charts use quiet line/area treatments and contextual labels rather than competitive scores.
- Settings are grouped as preferences, export, and privacy/account, with clear disclosure arrows.

## Navigation and journey

The canonical bottom navigation is **Today · Train · Progress · You**. The user journey is:

`Welcome → Create account / Sign in → Goals & preferences → Today`

From Today, users can branch to Train (`Workout details → Log sets & reps → Session complete`), Progress (`Strength / Weight / Habits`), or You (`Preferences / Export / Privacy`). A separate public path is `Welcome → Try the demo → Demo Today`, with fictional data kept separate from personal account data. Today also surfaces the quick check-in: water, sleep, and energy.

## Content and safety

Use language such as “build strength”, “move well”, “feel good”, “find your rhythm”, and “at your pace”. Never use shame, punitive streaks, competitive weight-loss rankings, medication dosing, or promises of medical outcomes. Keep weight as one optional signal alongside strength, energy, habits, and consistency.

## What to avoid

Avoid neon palettes, stark white clinical dashboards, dense desktop-first tables, overly gamified progress, red error-heavy feedback, and copy that implies the user has failed. Do not introduce new brand colors or independent component styles without adding them to `brand.ts` first.
