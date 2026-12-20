import React from "react";

function Branch({ path, leaves, depth }) {
  return (
    <g
      filter={"url(#soft" + { near: 3, far: 7, farther: 8 }[depth] + ")"}
      className={"branch " + depth}
    >
      <path d={path} fill="none" stroke="currentColor" strokeWidth="3" />
      {leaves.map(([x, y, a, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
          d={
            i % 2
              ? "M0 0 Q33 -52 115 0 Q50 58 0 0"
              : "M0 0 C32 -36 84 -34 124 0 C79 34 31 37 0 0"
          }
        />
      ))}
    </g>
  );
}
export default function Light() {
  return (
    <div className="scene" aria-hidden="true">
      <svg viewBox="0 0 1440 1080" preserveAspectRatio="none">
        <defs>
          {[58, 22, 10, 7, 8, 3].map((n) => (
            <filter
              key={n}
              id={"soft" + n}
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation={n} />
            </filter>
          ))}
          <radialGradient id="sun">
            <stop stopColor="#ffe0bc" />
            <stop offset="1" stopColor="#ffc681" />
          </radialGradient>
          <path id="glass" d="M385 595 L1460 -135 L1730 468 L564 920 Z" />
          <clipPath id="window">
            <use href="#glass" />
          </clipPath>
        </defs>
        <g className="light">
          <use
            href="#glass"
            fill="#ffb646"
            style={{ filter: "url(#soft58)", opacity: 0.63 }}
          />
          <use
            href="#glass"
            fill="url(#sun)"
            style={{ filter: "url(#soft22)" }}
          />
          <path
            d="M432 777 L1650 124 M831 239 L1100 780"
            fill="none"
            stroke="#38210c"
            strokeWidth="27"
            opacity=".55"
            style={{ filter: "url(#soft10)" }}
          />
        </g>
        <Branch
          depth="far"
          path="M1460 26 Q1220 160 800 240"
          leaves={[
            [1330, 90, 94, 1.3],
            [1210, 132, 119, 1.55],
            [1090, 167, 113, 1.1],
            [946, 207, 110, 1.35],
            [1230, 130, 201, 1.25],
            [1110, 163, 208, 1.3],
            [977, 200, 192, 1],
          ]}
        />
        <Branch
          depth="farther"
          path="M1500 250 Q1430 439 1180 620"
          leaves={[
            [1430, 380, 168, 1.24],
            [1355, 462, 155, 1.3],
            [1345, 478, 81, 1.15],
            [1230, 580, 164, 1.2],
          ]}
        />
        <Branch
          depth="near"
          path="M1470 20 Q1200 318 975 830"
          leaves={[
            [1381, 125, 179, 1.28],
            [1373, 131, 75, 1.44],
            [1300, 239, 163, 1.13],
            [1293, 250, 69, 1.68],
            [1221, 359, 146, 1.05],
            [1171, 454, 71, 1.55],
            [1160, 476, 174, 1.19],
            [1084, 605, 91, 1.48],
            [1076, 625, 154, 1.13],
            [988, 800, 123, 0.85],
          ]}
        />
      </svg>
      <div className="grain" />
    </div>
  );
}
