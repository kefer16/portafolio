const SPOKE_ANGLES = [0, 22.5, 45, 67.5, 90];
const SPOKE_LENGTH = 110;
const RING_FRACTIONS = [0.32, 0.58, 0.84];

const SPOKE_POINTS = SPOKE_ANGLES.map((deg) => {
   const rad = (deg * Math.PI) / 180;
   return { x: SPOKE_LENGTH * Math.cos(rad), y: SPOKE_LENGTH * Math.sin(rad) };
});

const SPOKE_PATHS = SPOKE_POINTS.map((p) => `M0,0 L${p.x.toFixed(1)},${p.y.toFixed(1)}`);

// Each ring segment sags toward the corner (control point pulled in to 80%
// of the midpoint) instead of running straight, which is what makes it read
// as a spun web rather than a spiderweb-shaped polygon.
const RING_PATHS = RING_FRACTIONS.map((f) =>
   SPOKE_POINTS.map((p, i) => {
      const x = p.x * f;
      const y = p.y * f;
      if (i === 0) return `M${x.toFixed(1)},${y.toFixed(1)}`;
      const prev = SPOKE_POINTS[i - 1];
      const cx = ((prev.x * f + x) / 2) * 0.8;
      const cy = ((prev.y * f + y) / 2) * 0.8;
      return `Q${cx.toFixed(1)},${cy.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;
   }).join(" ")
);

function CobwebCorner({ flip }: { flip?: boolean }) {
   return (
      <svg
         viewBox="0 0 110 110"
         className={`w-20 h-20 sm:w-32 sm:h-32 ${flip ? "-scale-x-100" : ""}`}
      >
         <g fill="none" stroke="#e2e8f0" strokeWidth="1.3" strokeLinecap="round" opacity="0.75">
            {SPOKE_PATHS.map((d, i) => <path key={`spoke-${i}`} d={d} />)}
            {RING_PATHS.map((d, i) => <path key={`ring-${i}`} d={d} />)}
         </g>
      </svg>
   );
}

// Halloween theme's header flourish, the counterpart to the christmas
// string lights: cobwebs tucked into the top corners rather than a strip
// hanging below, since a web reads at a corner and would look odd repeated
// across a whole width. Pinned to the navbar's bottom corners (top-full)
// rather than inside it: the navbar's translucent, blurred background
// swallowed webs drawn behind it, and drawing them over it clashed with its
// content. Hanging below its border, they sit in the open page area.
function SpookyCobwebs() {
   return (
      <div
         aria-hidden="true"
         className="hidden halloween:flex absolute top-full inset-x-0 justify-between pointer-events-none select-none z-0"
      >
         <CobwebCorner />
         <CobwebCorner flip />
      </div>
   );
}

export default SpookyCobwebs;
