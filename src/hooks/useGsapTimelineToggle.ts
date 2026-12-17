import { RefObject } from "react";
import { useGSAP } from "../lib/gsap/config";

export function useGsapTimelineToggle(
  timeline: RefObject<gsap.core.Timeline | null>,
  shouldPlay: boolean,
) {
  useGSAP(
    () => {
      if (shouldPlay) timeline.current?.play();
      else timeline.current?.reverse();
    },
    { dependencies: [shouldPlay] },
  );
}
