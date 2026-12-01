import { useMemo } from "react";
import { useProducts } from "./useProducts";
import { useMediaImages } from "./useMediaImages";
import type { SiteImage } from "../types/image";

export const useImageLookup = () => {
  const products = useProducts();
  const mediaImages = useMediaImages();

  return useMemo(() => {
    const byId = new Map<string, SiteImage>();

    for (const img of [...products.flatMap((p) => p.images), ...mediaImages]) {
      if (byId.has(img.id)) {
        console.warn(`[useImageLookup] duplicate image id "${img.id}"`);
      }
      byId.set(img.id, img);
    }

    return (id: string): SiteImage => {
      const img = byId.get(id);
      if (!img) throw new Error(`[useImageLookup] unknown image id "${id}"`);
      return img;
    };
  }, [products, mediaImages]);
};
