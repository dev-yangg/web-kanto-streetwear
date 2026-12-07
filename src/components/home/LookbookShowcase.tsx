import { Link } from "gatsby";
import React, { useRef } from "react";
import RightArrowCTA from "../RightArrowCTA";
import { gsap, SplitText, useGSAP } from "../../lib/gsap/config";
import { fadeUp, prepSplit, revealSplitText } from "../../lib/gsap/animation";
import { useLookbookShowcase } from "../../hooks/useLookbookShowcase";
import { GatsbyImage } from "gatsby-plugin-image";
import { cn } from "../../lib/tw-merge-config";

export default function LookbookShowcase() {
  const container = useRef<HTMLElement | null>(null);

  const products = useLookbookShowcase();

  const SLOTS = [
    "col-start-1 row-start-1 row-span-3 md:row-span-2", // 0: tall left
    "col-start-2 row-start-1 row-span-1", // 1: middle top
    "col-start-2 md:col-start-3 row-start-2 md:row-start-1 row-span-3 md:row-span-2", // 2: tall right
    "col-start-1 md:col-start-2 row-start-4 md:row-start-2 row-span-1", // 3: middle bottom
  ];

  const photos = products
    .flatMap((p) =>
      p.images.map((img, i) => ({
        key: `${p.slug}-${i}`,
        slug: p.slug,
        image: img.image,
        alt: img.alt,
      })),
    )
    .slice(0, SLOTS.length);

  useGSAP(
    () => {
      SplitText.create("h2", {
        type: "lines, words",
        mask: "lines",
        tag: "span",
        autoSplit: true,
        onSplit(self) {
          prepSplit(self);

          const tl = gsap.timeline({ defaults: { ease: "back.inOut" } });

          tl.set("h2", { autoAlpha: 1 });
          fadeUp("[data-animated=eyebrow]", { tl, position: 0 });
          revealSplitText(self.words, {
            tl,
            position: 0,
            vars: { stagger: 0.05 },
          });

          return tl;
        },
      });
    },
    { scope: container },
  );

  return (
    <section ref={container} className="section-block-padding bg-surface">
      <div className="content-boundary grid grid-cols-1 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0 grid-rows-[auto_auto]">
        <header className="flex flex-col lg:gap-y-3">
          <div>
            <p className="overflow-hidden">
              <span
                data-animated="eyebrow"
                className="inline-block invisible text-small uppercase ">
                LOOKBOOK
              </span>
            </p>
            <h2 className="invisible text-heading-2 font-display font-bold uppercase tracking-tighter lg:w-min leading-tight my-2 lg:my-4">
              The People Wear KANTŌ
            </h2>
          </div>
        </header>
        <div className="lg:col-span-3 grid aspect-7/8 md:aspect-15/6 grid-cols-2 md:grid-cols-3 grid-rows-4 md:grid-rows-2 gap-2 lg:row-span-2">
          {photos.map(({ key, image, alt, slug }, index) => {
            const even = index % 2 === 0;
            const lastImage = index === photos.length - 1;
            return (
              <GatsbyImage
                key={key}
                image={image}
                alt={alt}
                className={cn(`${SLOTS[index]}`)}
                imgClassName="object-[50%_0] object-cover"
              />
            );
          })}
        </div>
        <div className="flex justify-end mt-6 lg:mt-0 lg:justify-start">
          <RightArrowCTA to="/lookbook" ctaLabel="VIEW LOOKBOOK" />
        </div>
      </div>
    </section>
  );
}
