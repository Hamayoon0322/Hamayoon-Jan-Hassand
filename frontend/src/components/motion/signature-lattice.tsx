"use client";

import { useEffect, useState } from "react";

export function SignatureLattice() {
  const [motionEnabled, setMotionEnabled] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) setMotionEnabled(true);
    return () => setMotionEnabled(false);
  }, []);

  return (
    <div className="lattice-stage" data-motion={motionEnabled ? "on" : "off"}>
      <div className="lattice-label"><span>HJH / SYSTEM STUDY</span><span>01—04</span></div>
      <svg viewBox="0 0 560 390" role="img" aria-labelledby="lattice-title lattice-desc">
        <title id="lattice-title">The Signature Lattice</title>
        <desc id="lattice-desc">An abstract, static-first network of connected lines representing a personal digital signature. It is a visual motif, not a data visualization.</desc>
        <g className="lattice-lines">
          <path d="M42 102 158 52 250 112 341 42 504 100" />
          <path d="M42 102 92 213 158 52M92 213l158-101 88 114 166-126M42 102l147 178 61-168 88 114-96 103 163-41 101-188" />
          <path d="M92 213 42 330l147-50 82 89 67-123 97 80 69-106-159-17-63 166" />
          <path d="M158 52 189 280l152-238M250 112l21 227 54-114M504 100l-7 143-97 83M42 330l50-117 189 126 101-33 115-163" />
          <path d="M42 102 250 112 504 100M92 213l308 13 97 17M189 280l163-41 48 74M42 330l229 9 225-96" />
        </g>
        <path pathLength="1" className="lattice-trace" d="M42 330 92 213 158 52 250 112 341 42 504 100 400 226 352 239 271 339 189 280 92 213" />
        {[ [42,102],[158,52],[250,112],[341,42],[504,100],[92,213],[400,226],[352,239],[189,280],[42,330],[271,339],[449,322] ].map(([cx,cy],index)=><circle key={index} className="lattice-node" cx={cx} cy={cy} r={index<5?3.2:2.4}/>) }
        <circle cx="271" cy="339" r="13" fill="none" stroke="#CDE96D" strokeOpacity=".45" />
      </svg>
      <div className="lattice-caption"><span>DESIGN × TECHNOLOGY</span><span>STATIC SVG · REDUCED-MOTION READY</span></div>
    </div>
  );
}
