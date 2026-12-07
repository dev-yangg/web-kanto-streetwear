import React from "react";

import { HeadFC, Link } from "gatsby";
import { useImageLookup } from "../hooks/useImageLookup";
import { GatsbyImage } from "gatsby-plugin-image";
import RightArrowCTA from "../components/RightArrowCTA";
import SVG404 from "../components/SVG404";

export default function NotFoundPage() {
  const imageById = useImageLookup();
  const cover = imageById("kanto-404-background");

  return (
    <main className="relative min-h-dvh text-background grid place-items-center max-lg:place-content-center">
      <h1 className="sr-only">Page not found</h1>
      <div aria-hidden="true" className="fixed -z-10 inset-0">
        <GatsbyImage
          image={cover.image}
          alt=""
          className="h-full w-full"
          imgClassName="object-cover"
        />
      </div>
      <div className="content-boundary grid grid-cols-1 relative">
        <SVG404 className="w-[min(500px,100%)] row-start-1" />
        <div className="flex flex-col max-lg:items-center gap-4 -mt-14 max-lg:text-center">
          <p className="text-heading-1 min-[480px]:text-heading-display font-display tracking-tight font-extrabold leading-[.85]">
            WRONG <br />
            CORNER.
          </p>
          <p className="max-lg:text-balance leading-snug">
            This page isn't on our street. Head back to where the clothes are.
          </p>
          <div
            role="group"
            className="flex gap-5 flex-wrap w-[min(480px,100%)]">
            <RightArrowCTA
              to="/"
              ctaLabel="back to home"
              className="uppercase bg-accent text-foreground px-6 py-2 font-bold grow shrink-0 justify-center"
            />
            <Link
              to="/collections"
              className="grow shrink-0 text-center group relative isolate uppercase px-8 py-2 font-semibold border-2 border-background transition-colors duration-500 hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none">
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-background [clip-path:ellipse(75%_0%_at_50%_100%)] transition-[clip-path] duration-500 ease-out group-hover:[clip-path:ellipse(75%_150%_at_50%_100%)] group-focus-visible:[clip-path:ellipse(75%_150%_at_50%_100%)] motion-reduce:transition-none delay-100"
              />
              Browse Collections
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export const Head: HeadFC = () => <title>Not found</title>;
