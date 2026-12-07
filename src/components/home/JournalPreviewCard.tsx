import { GatsbyImage, IGatsbyImageData } from "gatsby-plugin-image";
import React from "react";
import { Journal } from "../../types/journal";
import { Link } from "gatsby";

interface Props extends Omit<Journal, "cover" | "description"> {
  coverImage: {
    id: string;
    alt: string;
    image: IGatsbyImageData;
  };
}

export default function JournalPreviewCard({
  slug,
  category,
  title,
  date,
  coverImage,
}: Props) {
  return (
    <article className="relative flex flex-col group hover:-translate-y-1 transition-transform duration-150 ease-in">
      <div className="overflow-hidden">
        <div className="group-hover:scale-115 transition-transform duration-300 ease-in-out">
          <GatsbyImage image={coverImage.image} alt={coverImage.alt} />
        </div>
      </div>
      <div className="py-3">
        <p className="text-tiny uppercase tracking-widest">{category}</p>
        <h3 className="font-bold font-display tracking-tight uppercase leading-none text-small md:text-regular pr-2">
          <Link
            to={`/journal/${slug}`}
            className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <time className="text-tiny" dateTime={date}>
          {date}
        </time>
      </div>
    </article>
  );
}
