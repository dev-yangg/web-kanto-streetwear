import React, { ReactNode, useEffect, useRef } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "../lib/gsap/config";
import AppHeader from "../components/AppHeader";
import AppFooter from "../components/AppFooter";
import { useLocation } from "@gatsbyjs/reach-router";

export default function AppLayout({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const { pathname } = useLocation();

  useLenis(ScrollTrigger.update);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => gsap.ticker.remove(update);
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    lenis.start(); // in case the menu left scroll locked
    lenis.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <>
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      <AppHeader />
      {children}
      <AppFooter />
    </>
  );
}
