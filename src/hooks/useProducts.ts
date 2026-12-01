import { useStaticQuery, graphql } from "gatsby";
import { useMemo } from "react";
import { normalizeProduct } from "../lib/products/normalizer";
import { Product } from "../types/product";

export const useProducts = () => {
  const data = useStaticQuery<Queries.UseProductsQuery>(graphql`
  query UseProducts {
   allMdx(
    sort: {frontmatter: {date: DESC}}
    filter: {fields: {collections: {eq: "products"}}}
    ) {
      nodes {
        frontmatter {
          buyUrl
          date
          images {
            id
            alt
            src {
              childImageSharp {
                gatsbyImageData(formats: AUTO, quality: 80, placeholder: BLURRED)
              }
            }
          }
          name
          seo {
            description
          }
          slug
          stock
          tags
        }
      }
    }
  }
`);

  return useMemo(
    () =>
      data.allMdx.nodes
        .map(normalizeProduct)
        .filter((p): p is Product => p !== null),
    [data],
  );
};
