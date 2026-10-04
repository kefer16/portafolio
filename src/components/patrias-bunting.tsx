// Deterministic pseudo-random (not Math.random) so the sway timing is
// identical between server and client render - no hydration mismatch.
function seededRandom(seed: number) {
   const x = Math.sin(seed) * 10000;
   return x - Math.floor(x);
}

const PENNANT_COLORS = ["#D91023", "#F6F1EA"]; // flag red, flag white

interface PatriasBuntingProps {
   segments?: number;
   perSegment?: number;
}

// Red-and-white pennant bunting (banderines) hanging from the header: the
// patrias counterpart to the christmas string lights, and just as literal a
// cue - it's what Peruvian streets and plazas are strung with every July.
// Pennants are placed along each wire dip with the quadratic Bezier
// formula, then hang straight down and sway a little from their top
// corner.
function PatriasBunting({ segments = 8, perSegment = 3 }: PatriasBuntingProps) {
   const width = 1600;
   const height = 52;
   const spacing = width / segments;
   const anchorY = 4;
   const dipY = 22;

   let wirePath = `M 0,${anchorY}`;
   for (let i = 0; i < segments; i++) {
      const midX = i * spacing + spacing / 2;
      const endX = (i + 1) * spacing;
      wirePath += ` Q ${midX.toFixed(1)},${dipY} ${endX.toFixed(1)},${anchorY}`;
   }

   const pennants: { x: number; y: number; color: string; delay: number; key: number }[] = [];
   for (let s = 0; s < segments; s++) {
      const p0x = s * spacing;
      const cxp = s * spacing + spacing / 2;
      const p1x = (s + 1) * spacing;
      for (let k = 0; k < perSegment; k++) {
         const tt = (k + 1) / (perSegment + 1);
         const x = (1 - tt) * (1 - tt) * p0x + 2 * (1 - tt) * tt * cxp + tt * tt * p1x;
         const y = (1 - tt) * (1 - tt) * anchorY + 2 * (1 - tt) * tt * dipY + tt * tt * anchorY;
         const index = s * perSegment + k;
         pennants.push({
            x,
            y,
            color: PENNANT_COLORS[index % PENNANT_COLORS.length],
            delay: Number((seededRandom(index + 1) * 3).toFixed(2)),
            key: index,
         });
      }
   }

   return (
      <div aria-hidden="true" className="hidden patrias:block w-full h-[52px] pointer-events-none select-none">
         <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="xMidYMin slice"
            className="w-full h-full overflow-visible"
         >
            <path d={wirePath} fill="none" stroke="#e6d9cf" strokeWidth="1.5" opacity="0.5" />
            {pennants.map((p) => (
               <polygon
                  key={p.key}
                  points={`${(p.x - 9).toFixed(1)},${p.y.toFixed(1)} ${(p.x + 9).toFixed(1)},${p.y.toFixed(1)} ${p.x.toFixed(1)},${(p.y + 27).toFixed(1)}`}
                  fill={p.color}
                  className="pennant"
                  style={{ animationDelay: `${p.delay}s` }}
               />
            ))}
         </svg>
      </div>
   );
}

export default PatriasBunting;
