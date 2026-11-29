import { graphql, useStaticQuery } from "gatsby";
import { useMemo } from "react";
import type { Product } from "../types/product";
import { useProducts } from "./useProducts";

export const useLookbookShowcase = (): Product[] => {
  const data = useStaticQuery<Queries.UseLookbookQuery>(graphql`
    query UseLookbook {
      lookbookShowcaseYaml {
        products
      }
    }
  `);

  const products = useProducts();

  return useMemo(() => {
    const slugs = data.lookbookShowcaseYaml?.products ?? [];
    const bySlug = new Map(products.map((p): [string, Product] => [p.slug, p]));

    return slugs.flatMap((slug) => {
      const product = slug ? bySlug.get(slug) : undefined;
      if (slug && !product)
        console.warn(`[lookbook] unknown product slug "${slug}"`);
      return product ? [product] : [];
    });
  }, [data, products]);
};
