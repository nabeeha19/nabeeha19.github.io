"use client";

import { useEffect, useRef } from "react";

// Across the whole page the pointer is the Sun by day and the Moon by night,
// and the dome's telescope tracks it. Only with a mouse or pen (hover and a
// fine pointer); touch keeps the system's own behaviour. On a link or a button
// the pointer goes into eclipse: by day the Moon slides over the Sun, the
// corona opens and the diamond ring flashes; by night Earth's shadow crosses
// the Moon and turns it copper. The Sun is limb-darkened, granulated and
// spotted; the Moon is a full Moon with its maria and Tycho's rays, turned as
// it is seen from Canberra (south up, compared with northern charts).
// Colours come from the --orb-* tokens through the classes below.

function Sun() {
  return (
    <svg className="orb orb-sun" viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="orb-sun-glow">
          <stop offset="0.5" className="orb-sun-glow" />
          <stop offset="1" className="orb-sun-glow orb-stop-clear" />
        </radialGradient>
        <radialGradient id="orb-sun-disc">
          <stop offset="0" className="orb-sun-core" />
          <stop offset="0.62" className="orb-sun-core2" />
          <stop offset="0.86" className="orb-sun-mid" />
          <stop offset="1" className="orb-sun-limb" />
        </radialGradient>
        <radialGradient id="orb-corona-fill">
          <stop offset="0.3" className="orb-corona-in" />
          <stop offset="1" className="orb-corona-in orb-stop-clear" />
        </radialGradient>
        <radialGradient id="orb-diamond-fill">
          <stop offset="0" className="orb-diamond-core" />
          <stop offset="1" className="orb-diamond-core orb-stop-clear" />
        </radialGradient>
        <filter id="orb-sun-grain" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 -1.6 0 0.95" result="noise" />
          <feFlood className="orb-sun-grain-ink" />
          <feComposite operator="in" in2="noise" />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
      </defs>
      <circle r="50" className="orb-sun-halo" fill="url(#orb-sun-glow)" />
      {/* the corona: an inner glow and long streamers, seen only in totality */}
      <g className="orb-corona">
        <circle r="40" fill="url(#orb-corona-fill)" />
        {[[8, 54, 7], [62, 44, 5], [118, 50, 6], [176, 40, 4.5], [232, 56, 6.5], [296, 46, 5]].map(([a, rx, ry]) => (
          <ellipse key={a} rx={rx} ry={ry} fill="url(#orb-corona-fill)" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="27" fill="url(#orb-sun-disc)" />
      <circle r="27" className="orb-sun-grain" filter="url(#orb-sun-grain)" />
      {/* a sunspot group: dark umbrae in lighter penumbrae */}
      <g className="orb-sun-spots">
        <ellipse cx="-8" cy="6" rx="3.1" ry="2.5" className="orb-sun-penumbra" />
        <ellipse cx="-8.2" cy="6.1" rx="1.5" ry="1.2" className="orb-sun-umbra" />
        <ellipse cx="-3.6" cy="7.6" rx="1.6" ry="1.3" className="orb-sun-penumbra" />
        <circle cx="-3.6" cy="7.6" r="0.7" className="orb-sun-umbra" />
        <ellipse cx="11" cy="-10" rx="2" ry="1.6" className="orb-sun-penumbra" />
        <circle cx="11" cy="-10" r="0.9" className="orb-sun-umbra" />
      </g>
      {/* the Moon's disc, a hair larger than the Sun's, and the last bead of sunlight at its edge */}
      <circle r="27.6" className="orb-occult" />
      <g className="orb-diamond" transform="translate(-19.5 -19.5)">
        <circle r="13" fill="url(#orb-diamond-fill)" />
        <circle r="2.4" className="orb-diamond-bead" />
      </g>
    </svg>
  );
}

function Moon() {
  return (
    <svg className="orb orb-moon" viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="orb-moon-glow">
          <stop offset="0.52" className="orb-moon-glow" />
          <stop offset="1" className="orb-moon-glow orb-stop-clear" />
        </radialGradient>
        <radialGradient id="orb-moon-disc" cx="0.46" cy="0.44">
          <stop offset="0" className="orb-moon-hi" />
          <stop offset="0.8" className="orb-moon-mid" />
          <stop offset="1" className="orb-moon-lo" />
        </radialGradient>
        <filter id="orb-moon-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id="orb-moon-grain" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="4" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 -1.8 0 1.05" result="noise" />
          <feFlood className="orb-moon-grain-ink" />
          <feComposite operator="in" in2="noise" />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
        <radialGradient id="orb-blood-fill" cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" className="orb-blood-hi" />
          <stop offset="0.62" className="orb-blood-mid" />
          <stop offset="1" className="orb-blood-lo" />
        </radialGradient>
        <radialGradient id="orb-blood-glow">
          <stop offset="0.52" className="orb-blood-glow" />
          <stop offset="1" className="orb-blood-glow orb-stop-clear" />
        </radialGradient>
        <clipPath id="orb-moon-clip">
          <circle r="27" />
        </clipPath>
      </defs>
      <circle r="50" fill="url(#orb-moon-glow)" />
      <circle r="50" className="orb-blood-halo" fill="url(#orb-blood-glow)" />
      <circle r="27" fill="url(#orb-moon-disc)" />
      {/* the near side as northern charts draw it, turned 180° for the south */}
      <g clipPath="url(#orb-moon-clip)" transform="rotate(180)">
        <g className="orb-moon-maria" filter="url(#orb-moon-soft)">
          <ellipse cx="-8" cy="-12" rx="7.5" ry="6" />{/* Imbrium */}
          <path d="M-22 -10 C-26 -2 -24 8 -18 14 C-14 10 -12 2 -13 -5 C-14 -10 -17 -12 -22 -10Z" />{/* Procellarum */}
          <circle cx="4.5" cy="-11.5" r="4.2" />{/* Serenitatis */}
          <ellipse cx="9" cy="-3" rx="5.6" ry="4.6" />{/* Tranquillitatis */}
          <ellipse cx="19.5" cy="-8.5" rx="3.3" ry="2.7" />{/* Crisium */}
          <ellipse cx="16.5" cy="4" rx="3" ry="4.6" />{/* Fecunditatis */}
          <circle cx="10.5" cy="8.5" r="2.4" />{/* Nectaris */}
          <ellipse cx="-6" cy="10" rx="4.8" ry="3.6" />{/* Nubium */}
          <circle cx="-14.5" cy="11.5" r="2.6" />{/* Humorum */}
          <ellipse cx="-1" cy="-21" rx="11" ry="1.8" />{/* Frigoris */}
          <ellipse cx="0" cy="1" rx="3" ry="2.2" />{/* Vaporum, Medii */}
        </g>
        <circle r="27" className="orb-moon-grain" filter="url(#orb-moon-grain)" />
        {/* Tycho and Copernicus, bright young craters; Tycho's rays */}
        <g className="orb-moon-rays">
          {[-80, -35, 10, 55, 100, 150, 200, 250].map((a) => (
            <line key={a} x1="-4" y1="20" x2={(-4 + 17 * Math.cos((a * Math.PI) / 180)).toFixed(2)} y2={(20 + 17 * Math.sin((a * Math.PI) / 180)).toFixed(2)} />
          ))}
        </g>
        <circle cx="-4" cy="20" r="1.3" className="orb-moon-crater" />
        <circle cx="-11" cy="-3" r="1.1" className="orb-moon-crater" />
        <circle cx="-15" cy="-7" r="0.7" className="orb-moon-crater" />
      </g>
      {/* a lunar eclipse: Earth's umbra slides across, soft-edged, and the Moon goes copper */}
      <g clipPath="url(#orb-moon-clip)">
        <circle r="46" className="orb-umbra" filter="url(#orb-moon-soft)" />
        <circle r="27" className="orb-blood" fill="url(#orb-blood-fill)" />
      </g>
    </svg>
  );
}

export default function OrbCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const el = ref.current;
    const root = document.documentElement;
    let x = -100;
    let y = -100;
    let mouse = false;
    // with a mouse the orb is always the pointer; on a link or a button it goes into eclipse
    const decide = (target) => {
      const onControl = mouse && !!target?.closest?.("a, button, [role=button], summary, label");
      el.dataset.show = mouse ? "on" : "off";
      el.dataset.eclipse = onControl ? "on" : "off";
    };
    const press = () => { el.dataset.press = "on"; };
    const release = () => { el.dataset.press = "off"; };
    const move = (event) => {
      mouse = event.pointerType === "mouse" || event.pointerType === "pen";
      x = event.clientX;
      y = event.clientY;
      el.style.translate = `${x}px ${y}px`;
      decide(event.target);
    };
    const leave = () => {
      el.dataset.show = "off";
    };
    // scrolling slides the page under a pointer that stays put
    const scroll = () => {
      if (mouse) decide(document.elementFromPoint(x, y));
    };
    root.classList.add("orb-cursor");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("orb-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="orb-pointer" data-show="off" data-eclipse="off" aria-hidden="true">
      <Sun />
      <Moon />
    </div>
  );
}
