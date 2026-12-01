"use client";

import { useRef, useState } from "react";

// A random fact from the draft's list; the button deals another, never the same
// one twice running. The text crossfades (opacity and a small lift only) and is
// announced politely. Without script the first fact shows and the button hides.
export default function FactShuffle({ facts }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  const timer = useRef(0);

  const next = () => {
    clearTimeout(timer.current);
    setOut(true);
    timer.current = setTimeout(() => {
      setI((cur) => (cur + 1 + Math.floor(Math.random() * (facts.length - 1))) % facts.length);
      setOut(false);
    }, 200);
  };

  return (
    <div className="fact-box" data-reveal>
      <p className="label fact-label">Random fact</p>
      <p className="fact-text" aria-live="polite" data-out={out ? "on" : "off"}>{facts[i]}</p>
      <button type="button" className="link text-btn" onClick={next}>Another fact</button>
    </div>
  );
}
