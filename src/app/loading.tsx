import { brand } from "@/design-language/brand";

export default function Loading() { return <main className="grid min-h-screen place-items-center bg-background"><div className="text-center"><img src={brand.assets.logoMark} alt="" className="mx-auto h-12 w-12 animate-pulse" /><p className="mt-4 text-sm text-textMuted">Making space for your next step…</p><span className="sr-only">Loading {brand.product.name}</span></div></main>; }
