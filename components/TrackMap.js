"use client";

import { Store, House } from "lucide-react";
import Rider from "@/components/Rider";

// A little city map drawn in code, with the route from the restaurant to your door and the rider on it.
const ROUTE = [
  [70, 250],
  [70, 165],
  [215, 165],
  [215, 85],
  [340, 85],
];
const lengths = ROUTE.slice(1).map((p, i) =>
  Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]),
);
const TOTAL = lengths.reduce((a, b) => a + b, 0);

// the point (and direction) a share of the way along the route
function along(f) {
  let d = f * TOTAL;
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1) {
      const k = Math.min(1, d / lengths[i]);
      const [a, b] = [ROUTE[i], ROUTE[i + 1]];
      return {
        x: a[0] + (b[0] - a[0]) * k,
        y: a[1] + (b[1] - a[1]) * k,
        dx: b[0] - a[0],
        seg: i,
      };
    }
    d -= lengths[i];
  }
}

const pts = (list) => list.map((p) => p.join(",")).join(" ");

export default function TrackMap({
  ride = 0,
  moving,
  showRider = true,
  className = "",
}) {
  const here = along(ride);
  const done = [...ROUTE.slice(0, here.seg + 1), [here.x, here.y]];
  const [sx, sy] = ROUTE[0];
  const [ex, ey] = ROUTE[ROUTE.length - 1];

  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-label="Map of your delivery"
    >
      <rect width="400" height="320" fill="#eef1e6" />
      {/* everything sits a little lower and left, so your door isn't hidden under the top buttons */}
      <g transform="translate(-18 18)">
        {/* park and water */}
        <path
          d="M250 190 h150 v130 h-170 c-10-40 0-90 20-130z"
          fill="#d6e9b6"
        />
        <circle cx="300" cy="250" r="14" fill="#c6e09c" />
        <circle cx="350" cy="225" r="10" fill="#c6e09c" />
        <path d="M0 0 h120 c-20 30-60 40-120 45z" fill="#cfe3ee" />
        {/* city blocks */}
        <g fill="#e1e6d5">
          {[
            [10, 60, 48, 90],
            [10, 182, 48, 55],
            [82, 60, 118, 90],
            [82, 182, 120, 50],
            [82, 245, 120, 75],
            [130, 0, 70, 70],
            [228, 0, 100, 70],
            [228, 100, 100, 50],
            [340, 100, 60, 75],
            [340, 0, 60, 70],
            [10, 262, 48, 58],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="6" />
          ))}
        </g>
        {/* roads */}
        <g stroke="#ffffff" strokeLinecap="round" fill="none">
          <path
            d="M70 -40 V320 M215 -40 V320 M0 165 H440 M0 85 H440"
            strokeWidth="14"
          />
          <path
            d="M0 240 H215 M340 -40 V320 M130 85 V165 M215 20 H440"
            strokeWidth="9"
          />
        </g>
        {/* the route: dotted ahead, solid where the rider has been */}
        <polyline
          points={pts(ROUTE)}
          fill="none"
          stroke="#5e8a25"
          strokeWidth="4"
          strokeDasharray="1 9"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <polyline
          points={pts(done)}
          fill="none"
          stroke="#5e8a25"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* restaurant */}
        <g transform={`translate(${sx} ${sy})`}>
          <circle r="17" fill="#ff6a2b" stroke="#fff" strokeWidth="4" />
          <Store
            x="-9"
            y="-9"
            width="18"
            height="18"
            color="#fff"
            strokeWidth={2.2}
          />
        </g>
        {/* your door */}
        <g transform={`translate(${ex} ${ey})`}>
          <circle r="26" fill="#5e8a25" opacity="0.15">
            <animate
              attributeName="r"
              values="18;30;18"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="17" fill="#3f5f17" stroke="#fff" strokeWidth="4" />
          <House
            x="-9"
            y="-9"
            width="18"
            height="18"
            color="#fff"
            strokeWidth={2.2}
          />
        </g>

        {/* the rider, facing the way he's going (he shows up once he has your food) */}
        {showRider && (
          <g transform={`translate(${here.x} ${here.y})`}>
            {moving && (
              <circle r="22" fill="#8fd13d" opacity="0.25">
                <animate
                  attributeName="r"
                  values="18;28;18"
                  dur="1.6s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <circle r="20" fill="#fff" stroke="#8fd13d" strokeWidth="3" />
            <g transform={here.dx < 0 ? "scale(-1 1)" : undefined}>
              <Rider bare x="-17" y="-19" width="34" height="36" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}
