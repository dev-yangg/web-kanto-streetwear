import React from "react";
import type { GatsbyBrowser } from "gatsby";
import AppLayout from "./layouts/AppLayout";

export const wrapPageElement: GatsbyBrowser["wrapPageElement"] = ({
  element,
  props,
}) => {
  // Gatsby's dev-only helper page. Skip the layout so "Preview custom 404 page"
  // doesn't end up wrapped twice.
  if (props.pageResources?.page?.path === "/dev-404-page/") return element;

  return <AppLayout>{element}</AppLayout>;
};
