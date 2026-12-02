"use client";

import { brand } from "@/design-language/brand";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main className="grid min-h-screen place-items-center bg-background p-6"><div className="panel max-w-md text-center"><p className="eyebrow">A small pause</p><h1 className="mt-2 text-2xl font-semibold">We couldn’t load that just now.</h1><p className="mt-3 text-sm leading-6 text-textMuted">Your progress is still yours. Try again, and if the problem continues, contact {brand.product.parentBrand} support.</p><button className="btn-primary mt-6" onClick={() => reset()}>Try again</button></div></main>; }
