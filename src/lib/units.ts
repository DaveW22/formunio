/** Unit helpers kept separate so account-backed forms can share exact conversions. */
export function kgToLb(kg: number): number { return Math.round(kg * 2.2046226218 * 10) / 10; }
export function lbToKg(lb: number): number { return Math.round(lb / 2.2046226218 * 10) / 10; }
export function cmToIn(cm: number): number { return Math.round(cm / 2.54 * 10) / 10; }
export function inToCm(inches: number): number { return Math.round(inches * 2.54 * 10) / 10; }
