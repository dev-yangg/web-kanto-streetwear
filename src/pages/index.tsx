import React from "react";
import type { HeadFC } from "gatsby";
import Hero from "../components/home/Hero";
import BrandStatement from "../components/home/BrandStatement";
import FeaturedLatest from "../components/home/FeaturedLatest";
import LookbookShowcase from "../components/home/LookbookShowcase";

export default function Homepage() {
  return (
    <main>
      <Hero />
      <BrandStatement />
      <FeaturedLatest />
      <LookbookShowcase />
    </main>
  );
}

export const Head: HeadFC = () => <title>Home | Kantō</title>;
