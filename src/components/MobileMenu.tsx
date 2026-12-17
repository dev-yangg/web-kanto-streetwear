import React, { useRef } from "react";
import AppLinks from "./AppLinks";
import { cn } from "../lib/tw-merge-config";
import { gsap, useGSAP } from "../lib/gsap/config";
import { useGsapTimelineToggle } from "../hooks/useGsapTimelineToggle";

interface Props {
  menuOpen: boolean;
  closeMenu: () => void;
}
export default function MobileMenu({ menuOpen, closeMenu }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const menuAnimTL = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      menuAnimTL.current = gsap
        .timeline({ paused: true, defaults: { ease: "circ.inOut" } })
        .from(container.current, { autoAlpha: 0, duration: 0.1 })
        .from("nav", { xPercent: 100, duration: 0.5 }, "-=0.25")
        .from(
          ".mobile-links",
          { yPercent: 100, autoAlpha: 0, duration: 0.2, stagger: 0.07 },
          "<0.35",
        );
    },
    { scope: container },
  );

  useGsapTimelineToggle(menuAnimTL, menuOpen);

  return (
    <div ref={container} className={cn("fixed inset-0 lg:hidden z-menu")}>
      <div
        aria-hidden="true"
        className="w-full h-full bg-[rgba(0,0,0)]/55 backdrop-blur-md"></div>
      <nav
        className={cn(
          "absolute inset-y-0 right-0 w-[min(450px,100%)] bg-foreground pt-app-header-height",
        )}>
        <AppLinks
          mobileMenu={true}
          className="mobile-links px-4 text-heading-2 font-bold"
          onClick={closeMenu}
        />
      </nav>
    </div>
  );
}
