// The travel constellation from Nabeeha's first draft: every star is a place
// she has been, joined in the draft's own order; the gold star is home (India).
// Positions use the draft's projection (longitude across, latitude down, with
// the British Isles pulled in so Europe and Asia share one sky). Drawn on the
// server; motion.jsx lights the stars and lines in turn.

const W = 1000;
const H = 540;

function pos(p) {
  let x = 40 + ((p[2] + 10) / 170) * 900;
  let y = 30 + ((62 - p[1]) / 105) * 480;
  if (p[2] < 5) x = 40 + (p[2] + 10) * 22;
  if (p[6]) { x += p[6]; y += p[7]; }
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// a fixed field of faint background stars, the same on every build
function field(n) {
  let seed = 19;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, () => [(rnd() * W).toFixed(1), (rnd() * H).toFixed(1), (rnd() * 1.3 + 0.3).toFixed(2), (rnd() * 0.5 + 0.15).toFixed(2)]);
}

export default function TravelMap({ places, links }) {
  const at = places.map(pos);
  const home = places.find((p) => p[5]);
  return (
    <figure className="travel" aria-labelledby="travel-title">
      <div className="travel-sky">
        <svg className="travel-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="travel-title travel-desc">
          <desc id="travel-desc">{`A star map of ${places.length} places Nabeeha has been: ${places.map((p) => p[0]).join(", ")}. ${home[0]} is home.`}</desc>
          <g className="stars-field" aria-hidden="true">
            {field(110).map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} opacity={o} />)}
          </g>
          <g className="travel-links">
            {links.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={at[a][0]} y1={at[a][1]} x2={at[b][0]} y2={at[b][1]} data-travel-link />
            ))}
          </g>
          {places.map((p, i) => (
            <g key={p[0]} className={`travel-star${p[5] ? " travel-star--home" : ""}`} data-travel-star>
              <circle className="travel-halo" cx={at[i][0]} cy={at[i][1]} r={p[5] ? 14 : 10} />
              <circle className="travel-dot" cx={at[i][0]} cy={at[i][1]} r={p[5] ? 6.5 : 4.5} />
              <text className="travel-label" x={at[i][0] + p[3]} y={at[i][1] + p[4]}>{p[0]}</text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="travel-caption">
        <span id="travel-title" className="travel-title">My travel constellation</span>
        <span className="travel-key">Gold is home: {home[0]}.</span>
        <span className="travel-list">{places.map((p) => p[0]).join(", ")}.</span>
      </figcaption>
    </figure>
  );
}
