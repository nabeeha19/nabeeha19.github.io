"use client";

import { useEffect } from "react";

// Marks the nav as stuck once the page leaves the top, so it can draw its
// paper and its rule over what scrolls beneath. Works under reduced motion too:
// the state changes, only the easing goes.
export default function NavWatch() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      root.toggleAttribute("data-stuck", window.scrollY > 4);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-stuck");
    };
  }, []);
  return null;
}
