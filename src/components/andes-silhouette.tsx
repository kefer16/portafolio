import SilhouetteFrame, { SILHOUETTE_EXTRA_X } from "@/components/silhouette-frame";

// Deterministic pseudo-random (not Math.random) so the ridge line is
// identical between server and client render - no hydration mismatch.
function seededRandom(seed: number) {
   const x = Math.sin(seed) * 10000;
   return x - Math.floor(x);
}

// Peaks past both ends of the viewBox (negative and >peakCount indices) so
// the range keeps going on ultrawide screens; the central 0..width peaks are
// unchanged.
function ridgePath(baseY: number, width: number, peakCount: number, seedOffset: number, minHeight: number, maxHeight: number) {
   const step = width / peakCount;
   const extra = Math.ceil(SILHOUETTE_EXTRA_X / step);
   const startX = -extra * step;
   const endX = (peakCount + extra) * step;
   let d = `M${startX.toFixed(1)},${baseY}`;
   for (let i = -extra; i <= peakCount + extra; i++) {
      const h = minHeight + seededRandom(i + seedOffset) * (maxHeight - minHeight);
      d += ` L${(i * step).toFixed(1)},${(baseY - h).toFixed(1)}`;
   }
   d += ` L${endX.toFixed(1)},${baseY} Z`;
   return d;
}

interface RidgeRowProps {
   baseY: number;
   width: number;
   peakCount: number;
   seedOffset: number;
   minHeight: number;
   maxHeight: number;
   fill: string;
   opacity: number;
}

function RidgeRow({ baseY, width, peakCount, seedOffset, minHeight, maxHeight, fill, opacity }: RidgeRowProps) {
   return <path d={ridgePath(baseY, width, peakCount, seedOffset, minHeight, maxHeight)} fill={fill} fillOpacity={opacity} />;
}

// A stepped mound: Inca agricultural terraces (andenes), the plainest
// visual shorthand for "Andes / Peru" that a mountain outline alone isn't.
// Symmetric, with a flat top wide enough to stand a flagpole on.
function terracePoints(cx: number, baseY: number, steps: number, stepW: number, stepH: number, topW: number) {
   const pts: [number, number][] = [];
   const halfTop = topW / 2;
   let x = cx - halfTop - steps * stepW;
   let y = baseY;
   pts.push([x, y]);
   for (let i = 0; i < steps; i++) {
      y -= stepH;
      pts.push([x, y]);
      x += stepW;
      pts.push([x, y]);
   }
   pts.push([cx + halfTop, y]);
   x = cx + halfTop;
   for (let i = 0; i < steps; i++) {
      x += stepW;
      pts.push([x, y]);
      y += stepH;
      pts.push([x, y]);
   }
   return pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
}

interface TerraceMoundProps {
   cx: number;
   baseY: number;
   steps: number;
   stepW: number;
   stepH: number;
   topW: number;
   fill: string;
}

function TerraceMound({ cx, baseY, steps, stepW, stepH, topW, fill }: TerraceMoundProps) {
   return <polygon points={terracePoints(cx, baseY, steps, stepW, stepH, topW)} fill={fill} />;
}

interface PeruFlagProps {
   x: number;
   baseY: number;
   scale?: number;
}

// The scene's one saturated color note, matching the village's lit
// windows and halloween's cobwebs: the red-white-red flag, rippling
// gently on its pole. Standing on a terrace's flat top rather than on the
// randomly-heighted ridge, so it's always actually grounded.
function PeruFlag({ x, baseY, scale = 1 }: PeruFlagProps) {
   const poleH = 46 * scale;
   const flagW = 36 * scale;
   const flagH = 22 * scale;
   const top = baseY - poleH;
   const band = flagW / 3;

   return (
      <g>
         <line x1={x} y1={baseY} x2={x} y2={top} stroke="#2a1218" strokeWidth={1.8 * scale} strokeLinecap="round" />
         <g style={{ transformBox: "fill-box", transformOrigin: "left center", animation: "flag-wave 3.2s ease-in-out infinite" }}>
            <rect x={x + 1} y={top} width={band} height={flagH} fill="#D91023" />
            <rect x={x + 1 + band} y={top} width={band} height={flagH} fill="#F6F1EA" />
            <rect x={x + 1 + band * 2} y={top} width={band} height={flagH} fill="#D91023" />
         </g>
      </g>
   );
}

// Patrias theme only: the Andes at dusk - a mountain ridge behind, Inca
// terraces up front, and the flag flying from the tallest one. Fixed to
// the bottom of the viewport like the other themes' silhouettes, always
// in view while scrolling. Both terraces sit inside the central ~640 units
// of the viewBox too, so on a narrow phone (which only shows the middle of
// the scene) at least one still shows.
function AndesSilhouette() {
   const width = 1600;

   return (
      <SilhouetteFrame className="hidden patrias:block">
         <RidgeRow baseY={205} width={width} peakCount={11} seedOffset={0} minHeight={45} maxHeight={110} fill="#3a1220" opacity={0.6} />
         <RidgeRow baseY={216} width={width} peakCount={16} seedOffset={40} minHeight={20} maxHeight={60} fill="#220b15" opacity={0.88} />
         <TerraceMound cx={1000} baseY={218} steps={5} stepW={26} stepH={13} topW={44} fill="#150610" />
         <TerraceMound cx={620} baseY={218} steps={3} stepW={22} stepH={11} topW={30} fill="#150610" />
         <PeruFlag x={1000} baseY={218 - 5 * 13} />
         <PeruFlag x={620} baseY={218 - 3 * 11} scale={0.7} />
      </SilhouetteFrame>
   );
}

export default AndesSilhouette;
