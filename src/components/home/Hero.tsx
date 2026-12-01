import { GatsbyImage, StaticImage } from "gatsby-plugin-image";
import React, { useRef } from "react";
import UpRightArrowCTA from "../UpRightArrowCTA";
import { gsap, useGSAP, SplitText } from "../../lib/gsap/config";
import { fadeUp, revealSplitText, prepSplit } from "../../lib/gsap/animation";
import { useProducts } from "../../hooks/useProducts";

export default function Hero() {
  const heroSection = useRef<HTMLElement | null>(null);
  const HERO_PRODUCT = "signature-bomber-jacket";

  const heroImage = useProducts().find((p) => p.slug === HERO_PRODUCT)
    ?.images[0];

  if (!heroImage) {
    throw new Error(`Hero image not found for product "${HERO_PRODUCT}"`);
  }

  useGSAP(
    () => {
      SplitText.create("h1", {
        type: "lines, words, chars",
        mask: "lines",
        tag: "span",
        autoSplit: true,
        onSplit(self) {
          prepSplit(self);

          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

          tl.set("h1", { autoAlpha: 1 });
          fadeUp("[data-animated=eyebrow]", { tl, position: 0 });
          revealSplitText(self.chars, { tl, position: 0.2 });
          fadeUp("[data-animated=cta]", {
            tl,
            position: ">-1",
            vars: { duration: 0.65 },
          });

          return tl;
        },
      });
    },
    { scope: heroSection },
  );

  return (
    <section
      ref={heroSection}
      className="grid grid-cols-1 md:bleed-grid-max min-h-[88dvh] lg:min-h-[80dvh] isolate">
      <GatsbyImage
        image={heroImage.image}
        alt={heroImage.alt}
        loading="eager"
        className="w-above-content-boundary h-auto mx-auto col-start-1 xl:col-start-2 col-end-4 xl:col-end-3 row-start-1 -z-10"
        imgClassName="object-[60%_50%] md:object-cover"
      />
      <div className="self-center row-start-1 col-start-1 md:col-start-2 md:col-end-3 grid content-boundary grid-cols-1 md:grid-cols-2">
        <div>
          <p className="inline-block text-accent font-semibold text-small overflow-y-clip">
            <span className="inline-block invisible" data-animated="eyebrow">
              NEW DROP/01
            </span>
          </p>
          <h1 className="invisible text-background text-heading-1 font-m-plus leading-none font-bold mt-2 mb-8 tracking-tighter w-[min(440px,100%)] md:w-[min(550px,100%)]">
            BUILT FOR THE CITY
          </h1>
          <div data-animated="cta" className="invisible">
            <UpRightArrowCTA
              path="/"
              label="VIEW THE DROP"
              className="bg-accent pl-7 pr-5 py-4 font-bold text-tiny hover:-translate-y-0.5 hover:translate-x-0.75 transition-transform duration-75 ease-in-sine group"
              labelClassName="transition-transform duration-75 ease-in-sine group-hover:translate-x-0.15"
              iconClassName="transition-transform duration-75 ease-in-sine group-hover:translate-x-0.75 group-hover:-translate-y-0.25"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
