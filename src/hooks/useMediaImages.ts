import { graphql, useStaticQuery } from "gatsby";
import { useMemo } from "react";

export const useMediaImages = () => {
  const data = useStaticQuery<Queries.UseMediaImagesQuery>(graphql`
    query UseMediaImages {
      allMediaYaml {
        nodes {
          images {
            id
            alt
            tags
            src {
              childImageSharp {
                gatsbyImageData
              }
            }
          }
        }
      }
    }
  `);

  return useMemo(
    () =>
      data.allMediaYaml.nodes
        .flatMap((node) => node.images ?? [])
        .flatMap((img) => {
          const gatsbyImage = img?.src?.childImageSharp?.gatsbyImageData;
          if (!img?.id || !gatsbyImage) return [];
          return [
            {
              id: img.id,
              alt: img.alt ?? "",
              tags: (img.tags ?? []).filter((t): t is string => !!t),
              image: gatsbyImage,
            },
          ];
        }),
    [data],
  );
};
