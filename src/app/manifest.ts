import type { MetadataRoute } from "next";
import { brand } from "@/design-language/brand";

export default function manifest(): MetadataRoute.Manifest {
  return { name: brand.product.name, short_name: brand.product.shortName, description: brand.metadata.description, start_url: "/", display: brand.manifest.display, background_color: brand.manifest.backgroundColor, theme_color: brand.manifest.themeColor, icons: [{ src: brand.assets.appIcon, sizes: "any", type: "image/svg+xml", purpose: "any maskable" }] };
}
