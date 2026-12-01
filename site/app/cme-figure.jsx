"use client";

import { useEffect, useRef } from "react";
import data from "./cme.json";

// Figure 2, a Lottie scrubbed by scroll: the page's position through the band
// is the time since the two eruptions left the Sun. Under reduced motion it
// holds one frame with both ejections in flight.
const STILL = 64;

export default function CmeFigure({ label }) {
  const box = useRef(null);

  useEffect(() => {
    let anim;
    let trigger;
    let cancelled = false;
    (async () => {
      const [{ default: lottie }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !box.current) return;
      gsap.registerPlugin(ScrollTrigger);
      anim = lottie.loadAnimation({
        container: box.current,
        renderer: "svg",
        loop: false,
        autoplay: false,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: false },
      });
      const last = data.op - 1;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      anim.addEventListener("DOMLoaded", () => {
        anim.goToAndStop(still ? STILL : 0, true);
        box.current?.setAttribute("data-ready", "");
        if (still) return;
        trigger = ScrollTrigger.create({
          trigger: box.current,
          start: "top 85%",
          end: "bottom 25%",
          scrub: 0.6,
          onUpdate: (self) => anim.goToAndStop(self.progress * last, true),
        });
      });
    })();
    return () => {
      cancelled = true;
      trigger?.kill();
      anim?.destroy();
    };
  }, []);

  return <div ref={box} className="cme-canvas" role="img" aria-label={label} />;
}
