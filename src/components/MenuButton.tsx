import React, { useRef } from "react";
import { useGSAP, gsap } from "../lib/gsap/config";
import { useGsapTimelineToggle } from "../hooks/useGsapTimelineToggle";

interface Props {
  menuOpen: boolean;
  toggleMenu: () => void;
}

export default function MenuButton({ menuOpen, toggleMenu }: Props) {
  const menuBtnIconRef = useRef<HTMLButtonElement>(null);
  const menuBtnIconTL = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const lineKeyframes = (values: number[]) => ({
        keyframes: { scaleX: values, easeEach: "circ.inOut" },
      });
      menuBtnIconTL.current = gsap
        .timeline({
          paused: true,
          defaults: {
            transformOrigin: "right",
            duration: 0.75,
            ease: "circ.inOut",
          },
        })
        .to(".line-1", {
          ...lineKeyframes([1, 0, 1]),
          backgroundColor: "var(--color-accent)",
        })
        .to(
          ".line-2",
          {
            ...lineKeyframes([1, 0, 0.75]),
            backgroundColor: "var(--color-accent)",
          },
          "<0.085",
        )
        .to(
          ".line-3",
          {
            ...lineKeyframes([1, 0, 0.25]),
            backgroundColor: "var(--color-accent)",
          },
          "<0.085",
        );
    },
    { scope: menuBtnIconRef },
  );

  useGsapTimelineToggle(menuBtnIconTL, menuOpen);

  return (
    <button
      aria-label="Menu"
      aria-expanded={menuOpen}
      aria-controls="Mobile Menu"
      onClick={toggleMenu}
      className="block lg:hidden size-8 relative z-menu-btn">
      <span
        ref={menuBtnIconRef}
        aria-hidden="true"
        className="flex flex-col justify-center gap-y-1.5 size-full">
        <span className="line-1 block bg-background w-full h-[0.1rem]"></span>
        <span className="line-2 block bg-background w-full h-[0.1rem]"></span>
        <span className="line-3 block bg-background w-full h-[0.1rem]"></span>
      </span>
    </button>
  );
}
