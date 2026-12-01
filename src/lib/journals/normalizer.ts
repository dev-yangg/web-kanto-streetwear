import { Journal } from "../../types/journal";

type MdxNode = Queries.UseJournalsQuery["allMdx"]["nodes"][number];

export const normalizeJournal = (node: MdxNode): Journal | null => {
  const f = node.frontmatter;
  if (!f?.slug || !f.title || !f.date || !f.category || !f.cover) {
    return null;
  }

  return {
    slug: f.slug,
    title: f.title,
    date: f.date,
    category: f.category,
    description: f.seo?.description || "",
    cover: f.cover,
  };
};
