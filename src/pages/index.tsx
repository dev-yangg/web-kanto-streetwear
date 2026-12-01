import React from "react";
import type { HeadFC } from "gatsby";
import Hero from "../components/home/Hero";
import BrandStatement from "../components/home/BrandStatement";
import FeaturedLatest from "../components/home/FeaturedLatest";
import LookbookShowcase from "../components/home/LookbookShowcase";
import JournalPreview from "../components/home/JournalPreview";

export default function Homepage() {
  return (
    <main>
      <Hero />
      <BrandStatement />
      <FeaturedLatest />
      <LookbookShowcase />
      <JournalPreview />
    </main>
  );
}

export const Head: HeadFC = () => <title>Home | Kantō</title>;
