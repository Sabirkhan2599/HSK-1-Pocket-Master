import React from 'react';

/**
 * A goal map drawn behind the session banner: a winding route with a stop for
 * each unit, the finished part drawn solid, a glowing "you are here" stop and
 * a flag at the end of the level. Pure SVG, scaled to fill the banner.
 */

type Pt = [number, number];

type Seg = [Pt, Pt, Pt, Pt];

// Two shapes: a tall "panel" for the right half of a wide banner, and a
// low "strip" that sits under the button on phones.
const ROUTES: Record<'panel' | 'strip', { box: [number, number]; segs: Seg[]; start: number; end: number }> = {
  panel: {
    box: [400, 300],
    segs: [
      [[24, 270], [84, 268], [104, 206], [166, 210]],
      [[166, 210], [236, 214], [252, 164], [214, 130]],
      [[214, 130], [178, 98], [226, 62], [288, 72]],
      [[288, 72], [328, 78], [344, 58], [366, 52]]
    ],
    start: 0.06,
    end: 0.84
  },
  strip: {
    box: [360, 64],
    segs: [
      [[6, 44], [50, 44], [64, 22], [112, 26]],
      [[112, 26], [160, 30], [166, 50], [214, 46]],
      [[214, 46], [262, 42], [276, 24], [326, 28]]
    ],
    start: 0.04,
    end: 0.86
  }
};

function bezier([p0, p1, p2, p3]: [Pt, Pt, Pt, Pt], t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
}

/** Point at fraction f (0..1) along the whole route, by segment. */
function pointAt(segs: Seg[], f: number): Pt {
  const x = Math.min(0.9999, Math.max(0, f)) * segs.length;
  const i = Math.floor(x);
  return bezier(segs[i], x - i);
}

function polyline(segs: Seg[], from: number, to: number, steps = 90): string {
  const pts: string[] = [];
  for (let s = 0; s <= steps; s++) {
    const [x, y] = pointAt(segs, from + ((to - from) * s) / steps);
    pts.push(`${s === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function fullPath(segs: Seg[]): string {
  return segs.map((s, i) => `${i === 0 ? `M${s[0][0]} ${s[0][1]} ` : ''}C${s[1][0]} ${s[1][1]} ${s[2][0]} ${s[2][1]} ${s[3][0]} ${s[3][1]}`).join(' ');
}

/** Faint map contours and grid lines, filling the whole banner. */
export const MapBackdrop: React.FC = () => (
  <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
    <g fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="1.2">
      <ellipse cx="90" cy="40" rx="170" ry="80" />
      <ellipse cx="90" cy="40" rx="120" ry="54" />
      <ellipse cx="90" cy="40" rx="70" ry="28" />
      <ellipse cx="700" cy="270" rx="190" ry="70" />
      <ellipse cx="700" cy="270" rx="130" ry="44" />
      <ellipse cx="700" cy="270" rx="70" ry="20" />
    </g>
    <g stroke="#fff" strokeOpacity="0.045" strokeWidth="1">
      {[100, 200, 300, 400, 500, 600, 700].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="300" />
      ))}
      {[75, 150, 225].map((y) => (
        <line key={y} x1="0" y1={y} x2="800" y2={y} />
      ))}
    </g>
  </svg>
);

export interface RouteStop {
  label: string;
  state: 'done' | 'current' | 'next';
}

export const RouteMap: React.FC<{ stops: RouteStop[]; goalLabel: string; variant?: 'panel' | 'strip'; className?: string }> = ({
  stops,
  goalLabel,
  variant = 'panel',
  className = ''
}) => {
  const { box, segs, start, end } = ROUTES[variant];
  const strip = variant === 'strip';
  const n = stops.length;
  const at = (i: number) => (n <= 1 ? start : start + ((end - start) * i) / (n - 1));
  const currentIdx = stops.findIndex((s) => s.state === 'current');
  const doneTo = currentIdx >= 0 ? at(currentIdx) : stops.length > 0 && stops.every((s) => s.state === 'done') ? 1 : 0;
  const [fx, fy] = pointAt(segs, 0.9999);
  const k = strip ? 0.7 : 1; // smaller marks on the strip

  return (
    <svg viewBox={`0 0 ${box[0]} ${box[1]}`} className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      {/* The route: dotted ahead, solid where you have been */}
      <path d={fullPath(segs)} fill="none" stroke="#fff" strokeOpacity="0.38" strokeWidth={3 * k} strokeLinecap="round" strokeDasharray={`1 ${10 * k}`} />
      {doneTo > 0 && (
        <path d={polyline(segs, 0, doneTo)} fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth={3.5 * k} strokeLinecap="round" className="route-draw" />
      )}

      {/* Stops */}
      {stops.map((s, i) => {
        const [x, y] = pointAt(segs, at(i));
        if (s.state === 'current') {
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={18 * k} fill="#fff" fillOpacity="0.2" className="route-pulse" style={{ transformOrigin: `${x}px ${y}px` }} />
              <circle cx={x} cy={y} r={9 * k} fill="#fff" />
              <circle cx={x} cy={y} r={4 * k} fill="#b5462d" />
              {!strip && (
                <g transform={`translate(${x} ${y - 32})`}>
                  <rect x="-34" y="-13" width="68" height="24" rx="12" fill="#fff" fillOpacity="0.96" />
                  <text x="0" y="3.6" textAnchor="middle" fontSize="12" fontWeight="700" fill="#8e3220" fontFamily="inherit">
                    {s.label}
                  </text>
                </g>
              )}
            </g>
          );
        }
        return s.state === 'done' ? (
          <g key={i}>
            <circle cx={x} cy={y} r={7.5 * k} fill="#fff" fillOpacity="0.9" />
            <path
              d={`M${x - 3.2 * k} ${y} l${2.1 * k} ${2.3 * k} l${4.3 * k} ${-4.6 * k}`}
              fill="none"
              stroke="#b5462d"
              strokeWidth={1.9 * k}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <circle key={i} cx={x} cy={y} r={6.5 * k} fill="#b5462d" fillOpacity="0.35" stroke="#fff" strokeOpacity="0.6" strokeWidth={2 * k} />
        );
      })}

      {/* Goal flag */}
      <g transform={`translate(${fx} ${fy}) scale(${k})`}>
        <circle cx="0" cy="0" r="5" fill="#f6c46a" />
        <line x1="0" y1="0" x2="0" y2="-30" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M1 -30 L22 -23.5 L1 -16 Z" fill="#f6c46a" />
        {!strip && (
          <text x="0" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fillOpacity="0.85" fontFamily="inherit">
            {goalLabel}
          </text>
        )}
      </g>
    </svg>
  );
};
