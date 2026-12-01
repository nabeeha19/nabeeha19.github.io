// The sky behind the hero: a pale day sky, and by night a dark one with the
// stars, which cross-fade with the theme. Drawn here, server-side; star
// positions come from a fixed seed, so every build is the same.

const W = 1440;
const H = 900;

function seeded(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (v) => Math.round(v * 10) / 10;

// The Southern Cross and the Pointers, from their right ascension (hours) and
// declination (degrees), projected about RA 13.2h, Dec −60°, north up and east
// to the left as the sky is seen. Brighter stars are drawn larger.
const CRUX = [
  { name: "Acrux", ra: 12.4433, dec: -63.099, mag: 0.8 },
  { name: "Mimosa", ra: 12.7953, dec: -59.689, mag: 1.25 },
  { name: "Gacrux", ra: 12.5194, dec: -57.113, mag: 1.6 },
  { name: "Delta Crucis", ra: 12.2525, dec: -58.749, mag: 2.8 },
  { name: "Epsilon Crucis", ra: 12.3561, dec: -60.401, mag: 3.6 },
  { name: "Alpha Centauri", ra: 14.66, dec: -60.835, mag: -0.1 },
  { name: "Hadar", ra: 14.0637, dec: -60.373, mag: 0.6 },
];

function starField() {
  const rand = seeded(20261112);
  const stars = [];
  for (let i = 0; i < 170; i++) {
    const x = rand() * W;
    // thinner toward the horizon, where the dome stands
    const y = Math.pow(rand(), 1.35) * H * 0.82;
    const big = rand();
    stars.push({ x: r1(x), y: r1(y), r: r1(big > 0.94 ? 1.5 : big > 0.7 ? 1 : 0.6), o: r1(0.35 + rand() * 0.6) });
  }
  const scale = 15;
  const at = [190, 190];
  const crux = CRUX.map((s) => {
    const x = at[0] - (s.ra - 13.2) * 15 * Math.cos((s.dec * Math.PI) / 180) * scale;
    const y = at[1] - (s.dec + 60) * scale;
    return { x: r1(x), y: r1(y), r: r1(Math.max(1.2, 3.1 - s.mag * 0.55)), o: 1 };
  });
  return { stars, crux };
}

export default function Sky() {
  const { stars, crux } = starField();
  return (
    <div className="sky" aria-hidden="true">
      <span className="sky-layer sky-layer--day" />
      <span className="sky-layer sky-layer--night" />
      <svg className="stars" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice">
        <g className="stars-field">
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} data-twinkle={i % 4 === 0 ? "" : undefined} />
          ))}
        </g>
        <g className="stars-crux">
          {crux.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} data-twinkle="" />
          ))}
        </g>
      </svg>
    </div>
  );
}
