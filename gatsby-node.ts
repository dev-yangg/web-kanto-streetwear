import type { GatsbyNode } from "gatsby";

console.log("[gatsby-node] loaded");

export const onCreateNode: GatsbyNode["onCreateNode"] = ({
  node,
  actions,
  getNode,
}) => {
  if (node.internal.type !== "Mdx") return;

  const file = node.parent ? getNode(node.parent) : null;
  console.log(
    `[onCreateNode] Mdx parent=${node.parent} source=${file?.sourceInstanceName}`,
  );
  if (!file) return;

  actions.createNodeField({
    node,
    name: "collections",
    value: file.sourceInstanceName as string,
  });
};
