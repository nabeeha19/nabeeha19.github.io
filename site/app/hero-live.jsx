"use client";

import { useEffect, useRef } from "react";
import { currentTheme } from "./theme";

// The live dome. The page first shows a vector still (the telescope raised by
// day, parked by night); this loads the 3D model built from the same scene,
// starts it in the same pose, and fades the still out. From the first pointer
// move on, the dome turns and the telescope rises toward the pointer, in
// either theme. Under reduced motion it holds the still's pose.
const STILL = { light: Date.parse("2026-11-12T07:30:00+11:00"), dark: Date.parse("2026-11-12T23:30:00+11:00") };

export default function HeroLive() {
  const host = useRef(null);

  useEffect(() => {
    const node = host.current;
    const sink = node.closest(".hero-dome-sink");
    const plate = node.closest(".hero")?.querySelector(".hero-plate");
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      let mod;
      try {
        mod = await import(/* webpackIgnore: true */ "/observatory/live.js");
      } catch {
        return; // the still stays
      }
      if (cancelled) return;
      if (!document.getElementById("observatory-live-css")) {
        const style = document.createElement("style");
        style.id = "observatory-live-css";
        style.textContent = mod.CSS;
        document.head.append(style);
      }
      // the still's pose: at 07:30 the telescope on the Sun, at 23:30 parked
      const sun = mod.sunOf(STILL[currentTheme()]);
      node.dataset.theme = currentTheme();
      const live = mod.mount(node, { rest: { az: sun.az, alt: sun.alt } });
      for (const el of [sink, plate]) el?.setAttribute("data-live", "");
      const mirror = () => (node.dataset.theme = currentTheme());
      window.addEventListener("themechange", mirror);
      cleanup = () => {
        window.removeEventListener("themechange", mirror);
        for (const el of [sink, plate]) el?.removeAttribute("data-live");
        live.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div ref={host} className="hero-live iso" />;
}
