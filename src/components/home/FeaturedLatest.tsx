import React, { useEffect, useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import { Link } from "gatsby";
import { ArrowRight } from "lucide-react";
import { Product } from "../../types/product";
import FeaturedCard from "./FeaturedCard";
import RightArrowCTA from "../RightArrowCTA";

const LIMIT = 3;

export default function FeaturedLatest() {
  const latest = useProducts().slice(0, LIMIT);

  return (
    <section className="py-14">
      <div className="content-boundary">
        <header className="flex items-center justify-between mb-3">
          <h2 className="uppercase font-semibold tracking-tighter text-small">
            Latest Drop
          </h2>
          <RightArrowCTA to="/products" ctaLabel="View All Drops" />
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {latest.map(({ slug, images, name, stock }) => {
            const cover = images[0];

            return (
              <FeaturedCard
                key={slug}
                imageUrl={cover.image}
                imageAlt={cover.alt}
                name={name}
                isAvailable={stock > 0}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
