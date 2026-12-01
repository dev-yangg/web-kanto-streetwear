import { useMemo } from "react";
import { useProducts } from "./useProducts";

export const useProductImage = (id: string) => {
  const products = useProducts();

  const imageById = useMemo(
    () =>
      new Map(
        products.flatMap((p) => p.images.map((img) => [img.id, img] as const)),
      ),
    [products],
  );

  const image = imageById.get(id);
  if (!image) throw new Error(`[useProductImage] unknown image id "${id}"`);
  return image;
};
