"use client";

import { useEffect } from "react";

// Every animation on the page, in one place. Markup opts in with data
// attributes; nothing here is needed to read the page. Under reduced motion
// none of it runs, and html.motion-ready is set at once so nothing stays
// hidden. Only transform and opacity move.
const CALM = "(prefers-reduced-motion: no-preference)";
const WIDE = `${CALM} and (min-width: 50rem)`;
const FINE = `${CALM} and (hover: hover) and (pointer: fine)`;

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    let mm;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      await document.fonts?.ready;
      if (cancelled) return;
      mm = gsap.matchMedia();

      mm.add(CALM, () => {
        const q = (sel) => gsap.utils.toArray(sel);
        const ease = "expo.out";

        // ---------- the first screen: the letters climb out of their words, the dome rises like a planet
        const name = new SplitText(".hero-name", { type: "words,chars", mask: "words", wordsClass: "word", charsClass: "char" });
        const intro = gsap.timeline({ defaults: { ease, duration: 1.2 } });
        intro
          .fromTo(".sky", { opacity: 0 }, { opacity: 1, duration: 1.8, ease: "power1.out" }, 0)
          .fromTo(name.chars, { yPercent: 115, rotation: 9, transformOrigin: "0% 100%" }, { yPercent: 0, rotation: 0, stagger: 0.045, duration: 1.3 }, 0.1)
          .fromTo(".hero-dome-wrap", { yPercent: 30, scale: 0.9, opacity: 0, transformOrigin: "50% 100%" }, { yPercent: 0, scale: 1, opacity: 1, duration: 2, ease: "power4.out" }, 0.3)
          .fromTo(".hero-copy > *", { y: 32, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 1 }, 0.95)
          .fromTo(".hero-actions > *", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.9, ease: "back.out(2)" }, 1.25)
          .fromTo(".hero-plate", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9 }, 1.5)
          .fromTo(".nav > *", { y: -24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.9 }, 0.2);
        root.classList.add("motion-ready");

        // scrolling away: the stars drift, the dome sinks and the name lifts away. The sink moves the
        // child of what the intro moves, so the two never fight over one transform.
        const away = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 };
        gsap.to(".stars", { yPercent: 14, scrollTrigger: away, ease: "none" });
        gsap.to(".hero-dome-sink", { yPercent: 18, scale: 0.94, transformOrigin: "50% 100%", scrollTrigger: away, ease: "none" });
        gsap.to(".hero-name", { yPercent: -45, scale: 0.92, opacity: 0.1, scrollTrigger: away, ease: "none" });
        gsap.to(".hero-copy", { yPercent: -30, opacity: 0, scrollTrigger: { ...away, end: "45% top" }, ease: "none" });

        // the nav's hairline fills with how far down the page you are
        gsap.to(".nav-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

        // the stars twinkle, only while the night sky is showing
        const twinkle = gsap.timeline({ paused: true, repeat: -1 });
        q("[data-twinkle]").forEach((star) => {
          twinkle.to(star, { opacity: gsap.utils.random(0.15, 0.5), duration: gsap.utils.random(0.8, 2.4), yoyo: true, repeat: 1, ease: "sine.inOut" }, gsap.utils.random(0, 4));
        });
        const night = () => (root.dataset.theme === "dark" ? twinkle.play() : twinkle.pause());
        night();
        window.addEventListener("themechange", night);

        // ---------- sections: rules draw, lines climb, numbers count
        q("[data-rule]").forEach((rule) => {
          gsap.from(rule, { scaleX: 0, transformOrigin: "0 50%", duration: 1.6, ease: "power3.inOut", scrollTrigger: { trigger: rule, start: "top 90%" } });
        });
        q("[data-lines]").forEach((el) => {
          const split = new SplitText(el, { type: "lines", mask: "lines", linesClass: "line" });
          gsap.from(split.lines, { yPercent: 115, rotation: 4, transformOrigin: "0% 100%", duration: 1.3, stagger: 0.1, ease, scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        q("[data-words]").forEach((el) => {
          const split = new SplitText(el, { type: "words", wordsClass: "word" });
          gsap.from(split.words, { opacity: 0.08, y: 14, duration: 0.4, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.6 } });
        });
        q("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: 48, opacity: 0, duration: 1.2, ease, scrollTrigger: { trigger: el, start: "top 90%" } });
        });
        q("[data-stagger]").forEach((list) => {
          gsap.from(list.children, { y: 44, opacity: 0, duration: 1.1, stagger: 0.13, ease, scrollTrigger: { trigger: list, start: "top 88%" } });
        });
        q("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          // the digits are aria-hidden; the caption carries the number
          const shown = { v: 0 };
          el.textContent = "0";
          gsap.fromTo(shown, { v: 0 }, {
            v: end, duration: 2.4, ease: "power3.out",
            onUpdate: () => (el.textContent = String(Math.round(shown.v))),
            scrollTrigger: { trigger: el, start: "top 80%" },
          });
        });
        q("[data-guide]").forEach((guide, i) => {
          gsap.from(guide, { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, delay: 0.3 + i * 0.25, ease: "power3.inOut", scrollTrigger: { trigger: ".specimen", start: "top 50%" } });
        });

        // the figure in the band rises in
        gsap.from(".cme", { y: 80, opacity: 0, duration: 1.4, ease, scrollTrigger: { trigger: ".cme", start: "top 88%" } });

        // languages: the words slide in from alternate sides, tied to the scroll
        q(".waterfall-stage").forEach((stage, i) => {
          gsap.fromTo(stage, { xPercent: i % 2 ? 14 : -14, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "top 62%", scrub: 0.8 } });
        });
        q(".waterfall-meta").forEach((meta) => {
          gsap.from(meta, { y: 20, opacity: 0, duration: 0.9, ease, scrollTrigger: { trigger: meta, start: "top 88%" } });
        });

        // the travel constellation: the sky fades up, the places light one by one, then the lines join them
        if (document.querySelector(".travel-sky")) {
          gsap.timeline({ scrollTrigger: { trigger: ".travel-sky", start: "top 75%" } })
            .from(".travel .stars-field", { opacity: 0, duration: 1.4, ease: "power1.out" }, 0)
            .from("[data-travel-star]", { scale: 0, opacity: 0, svgOrigin: (i, el) => { const d = el.querySelector(".travel-dot"); return `${d.getAttribute("cx")} ${d.getAttribute("cy")}`; }, stagger: 0.09, duration: 0.7, ease: "back.out(3)" }, 0.1)
            .from("[data-travel-link]", { opacity: 0, stagger: 0.08, duration: 0.5, ease: "power1.out" }, 0.6);
        }

        // hovering a language turns its native word into a running loop of its English name.
        // The word leaves the way the pointer is heading and the loop arrives from the side the
        // pointer came in; the loop whooshes in fast and settles, rows alternate direction.
        const rowsOff = [];
        q("[data-lang-row]").forEach((row, i) => {
          const word = row.querySelector(".waterfall-word");
          const marquee = row.querySelector(".waterfall-marquee");
          const track = row.querySelector(".marquee-track");
          const left = i % 2 === 0;
          const loop = gsap.fromTo(track, { xPercent: left ? 0 : -50 }, { xPercent: left ? -50 : 0, duration: 14, ease: "none", repeat: -1, paused: true });
          const side = (e) => {
            const r = row.getBoundingClientRect();
            return e.clientY < r.top + r.height / 2 ? -1 : 1;
          };
          let open = false;
          let swap;
          // a quick handoff: the outgoing piece snaps away and is gone in 0.14s, the incoming
          // one follows 40ms behind it, so the two never sit on top of each other
          const show = (e) => {
            if (open) return;
            open = true;
            const s = side(e);
            loop.progress(0).play();
            gsap.fromTo(loop, { timeScale: 3.5 }, { timeScale: 1, duration: 1.6, ease: "power3.out", overwrite: true });
            swap?.kill();
            swap = gsap.timeline()
              .to(word, { yPercent: -s * 110, duration: 0.4, ease: "expo.out" }, 0)
              .to(word, { opacity: 0, duration: 0.14, ease: "none" }, 0)
              .fromTo(marquee, { yPercent: s * 110, autoAlpha: 1 }, { yPercent: 0, duration: 0.7, ease: "expo.out" }, 0.04);
          };
          const hide = (e) => {
            if (!open) return;
            open = false;
            const s = side(e);
            gsap.to(loop, { timeScale: 4, duration: 0.4, ease: "power2.in", overwrite: true });
            swap?.kill();
            swap = gsap.timeline({ onComplete: () => loop.pause() })
              .to(marquee, { yPercent: s * 110, duration: 0.4, ease: "expo.out" }, 0)
              .to(marquee, { autoAlpha: 0, duration: 0.14, ease: "none" }, 0)
              .fromTo(word, { yPercent: -s * 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out" }, 0.04);
          };
          const enter = (e) => e.pointerType !== "touch" && show(e);
          const leave = (e) => e.pointerType !== "touch" && hide(e);
          const tap = (e) => e.pointerType === "touch" && (open ? hide(e) : show(e));
          row.addEventListener("pointerenter", enter);
          row.addEventListener("pointerleave", leave);
          row.addEventListener("pointerup", tap);
          rowsOff.push(() => {
            row.removeEventListener("pointerenter", enter);
            row.removeEventListener("pointerleave", leave);
            row.removeEventListener("pointerup", tap);
          });
        });

        // and they lean into a fast scroll, then straighten
        const skew = q("[data-skew]");
        const skewTo = gsap.quickTo(skew, "skewX", { duration: 0.6, ease: "power3.out" });
        const settle = gsap.delayedCall(0.12, () => skewTo(0)).pause();
        const lean = ScrollTrigger.create({
          onUpdate: (self) => {
            skewTo(gsap.utils.clamp(-10, 10, self.getVelocity() / -260));
            settle.restart(true);
          },
        });

        // ---------- the footer: the title writes itself in, the name climbs letter by letter
        const footTitle = new SplitText(".footer-title", { type: "words,chars", mask: "words", wordsClass: "word", charsClass: "char" });
        gsap.from(footTitle.chars, { yPercent: 115, stagger: 0.03, duration: 1, ease, scrollTrigger: { trigger: ".footer", start: "top 75%" } });
        const mark = new SplitText(".footer-mark", { type: "chars", charsClass: "char" });
        gsap.from(mark.chars, { yPercent: 105, stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".footer-mark", start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
        gsap.from(".footer-base > *", { y: 20, opacity: 0, stagger: 0.1, duration: 0.9, ease, scrollTrigger: { trigger: ".footer-base", start: "top 98%" } });

        return () => {
          window.removeEventListener("themechange", night);
          twinkle.kill();
          settle.kill();
          lean.kill();
          rowsOff.forEach((off) => off());
        };
      });

      // wide screens: the ink band opens out from the middle, the footer slides out from under the page
      mm.add(WIDE, () => {
        gsap.fromTo(".band-bg", { scaleX: 0.86, scaleY: 0.92 }, { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: ".band", start: "top bottom", end: "top 25%", scrub: 0.6 } });
        gsap.fromTo(".footer-inner", { yPercent: -22 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
        gsap.fromTo(".specimen-digits", { scale: 0.7, transformOrigin: "0% 100%" }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".specimen", start: "top bottom", end: "top 50%", scrub: 0.8 } });
      });

      // a mouse: the buttons lean toward the pointer, the name and the stars drift against it
      mm.add(FINE, () => {
        const offs = [];
        gsap.utils.toArray("[data-magnet]").forEach((btn) => {
          const x = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
          const y = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e) => {
            const r = btn.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.35);
            y((e.clientY - (r.top + r.height / 2)) * 0.45);
          };
          const leave = () => gsap.to(btn, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)" });
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", leave);
          offs.push(() => { btn.removeEventListener("pointermove", move); btn.removeEventListener("pointerleave", leave); });
        });

        const hero = document.querySelector(".hero");
        if (hero) {
          const nx = gsap.quickTo(".hero-name", "x", { duration: 1.2, ease: "power3.out" });
          const sx = gsap.quickTo(".stars", "x", { duration: 1.6, ease: "power3.out" });
          const sy = gsap.quickTo(".stars", "y", { duration: 1.6, ease: "power3.out" });
          const drift = (e) => {
            const r = hero.getBoundingClientRect();
            const dx = (e.clientX - r.left) / r.width - 0.5;
            const dy = (e.clientY - r.top) / r.height - 0.5;
            nx(dx * -28);
            sx(dx * -40);
            sy(dy * -24);
          };
          hero.addEventListener("pointermove", drift);
          offs.push(() => hero.removeEventListener("pointermove", drift));
        }
        return () => offs.forEach((off) => off());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        root.classList.add("motion-ready");
      });
    })();
    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return null;
}
