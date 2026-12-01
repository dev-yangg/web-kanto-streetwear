import { graphql, useStaticQuery } from "gatsby";
import { normalizeJournal } from "../lib/journals/normalizer";
import { Journal } from "../types/journal";
import { useMemo } from "react";

export const useJournals = () => {
  const data = useStaticQuery<Queries.UseJournalsQuery>(graphql`
        query UseJournals {
            allMdx(
                filter: {fields: {collections: {eq: "journals"}}}
                sort: {frontmatter: {date: DESC}}
            ) {
                nodes {
                frontmatter {
                    cover
                    date
                    seo {
                    description
                    }
                    slug
                    title
                    category
                }
                body
                }
            }
            }`);

  return useMemo(
    () =>
      data.allMdx.nodes
        .map(normalizeJournal)
        .filter((j): j is Journal => j !== null),
    [data],
  );
};
