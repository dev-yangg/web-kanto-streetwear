import React from "react";
import { useJournals } from "../../hooks/useJournals";
import { useProductImage } from "../../hooks/useProductImage";
import RightArrowCTA from "../RightArrowCTA";
import JournalPreviewCard from "./JournalPreviewCard";
import { useImageLookup } from "../../hooks/useImageLookup";

export default function JournalPreview() {
  const getImage = useImageLookup();
  const journals = useJournals()
    .slice(0, 3)
    .map((journal) => ({
      ...journal,
      coverImage: getImage(journal.cover),
    }));

  return (
    <section className="section-block-padding">
      <div className="content-boundary">
        <header className="flex items-center justify-between mb-3">
          <h2 className="uppercase font-semibold tracking-tighter text-small">
            Journal
          </h2>
          <RightArrowCTA to="/journals" ctaLabel="View All Articles" />
        </header>
        <ul
          role="list"
          className="grid grid-flow-col auto-cols-[60%] md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none">
          {journals.map(({ slug, category, title, date, coverImage }) => (
            <li key={slug}>
              <JournalPreviewCard
                slug={slug}
                category={category}
                title={title}
                date={date}
                coverImage={coverImage}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
