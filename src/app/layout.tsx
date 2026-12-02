import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/design-language/brand";
import { createThemeStyles } from "@/design-language/tokens";

export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"), title: brand.metadata.title, description: brand.metadata.description, applicationName: brand.product.name, icons: { icon: brand.assets.favicon }, openGraph: { title: brand.metadata.socialTitle, description: brand.metadata.socialDescription, images: [brand.assets.socialImage] } };
export const viewport: Viewport = { themeColor: brand.metadata.themeColor };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><head><style dangerouslySetInnerHTML={{ __html: createThemeStyles() }} /></head><body>{children}</body></html>; }
