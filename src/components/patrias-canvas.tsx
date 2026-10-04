"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import CanvasErrorBoundary from "./canvas-error-boundary";

// Mostly flag red and warm white, with a little escudo gold - read as
// confetti/petals rather than snow because of the color mix, even though
// the fall mechanics are the same.
function generateConfettiColors(count: number) {
   const colors = new Float32Array(count * 3);
   for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const roll = Math.random();
      if (roll < 0.55) {
         colors[i3] = 0.85; colors[i3 + 1] = 0.063; colors[i3 + 2] = 0.137; // flag red
      } else if (roll < 0.9) {
         colors[i3] = 1; colors[i3 + 1] = 0.96; colors[i3 + 2] = 0.92; // warm white
      } else {
         colors[i3] = 0.96; colors[i3 + 1] = 0.77; colors[i3 + 2] = 0.2; // gold
      }
   }
   return colors;
}

interface ConfettiLayerProps {
   count: number;
   size: number;
   speedRange: [number, number];
   zRange: [number, number];
   opacity: number;
   flutter: number;
}

// One depth layer of falling confetti. Same parallax idea as the snow and
// star layers (near = bigger/faster, far = smaller/slower), but with a
// wider sideways flutter so the pieces sway like petals instead of
// dropping straight down.
function ConfettiLayer({ count, size, speedRange, zRange, opacity, flutter }: ConfettiLayerProps) {
   const pointsRef = useRef<THREE.Points>(null);

   const positions = useMemo(() => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
         const i3 = i * 3;
         arr[i3] = (Math.random() - 0.5) * 50;
         arr[i3 + 1] = Math.random() * 50 - 25;
         arr[i3 + 2] = zRange[0] + Math.random() * (zRange[1] - zRange[0]);
      }
      return arr;
   }, [count, zRange]);

   const colors = useMemo(() => generateConfettiColors(count), [count]);

   const speeds = useMemo(() => {
      const arr = new Float32Array(count);
      for (let i = 0; i < count; i++) arr[i] = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
      return arr;
   }, [count, speedRange]);

   useFrame((state) => {
      if (!pointsRef.current) return;
      const arr = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const t = state.clock.elapsedTime;

      for (let i = 0; i < count; i++) {
         const i3 = i * 3;
         arr[i3 + 1] -= speeds[i];
         arr[i3] += Math.sin(t * 0.8 + i) * flutter;

         if (arr[i3 + 1] < -25) {
            arr[i3 + 1] = 25;
            arr[i3] = (Math.random() - 0.5) * 50;
         }
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
   });

   return (
      <Points ref={pointsRef} positions={positions} colors={colors} stride={3} frustumCulled={false}>
         <PointMaterial
            transparent
            vertexColors
            size={size}
            sizeAttenuation
            depthWrite={false}
            opacity={opacity}
         />
      </Points>
   );
}

// An Andean condor gliding with its wings spread, drawn once to a canvas
// and reused as a sprite texture - no external art, same trick as the
// bat / ghost / sleigh shapes. Seen from below and left-right symmetric,
// so unlike the sleigh it needs no mirroring for the flight direction.
// The feathered "fingers" along the trailing edge are what make it read
// as a condor rather than a generic bird.
function createCondorTexture() {
   const canvas = document.createElement("canvas");
   canvas.width = 300;
   canvas.height = 90;
   const ctx = canvas.getContext("2d");
   if (ctx) {
      const cx = 150;
      ctx.fillStyle = "#12060a";

      const wing: [number, number][] = [
         [6, 46], [40, 36], [90, 28], [136, 26], [148, 30],
         [141, 44], [137, 36], [127, 50], [121, 42], [107, 54],
         [101, 46], [83, 56], [75, 48], [50, 56], [20, 58], [6, 54],
      ];

      [1, -1].forEach((side) => {
         ctx.beginPath();
         wing.forEach(([dx, y], i) => {
            const x = cx + side * dx;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
         });
         ctx.closePath();
         ctx.fill();
      });

      ctx.beginPath();
      ctx.ellipse(cx, 50, 9, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, 30, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 8, 62);
      ctx.lineTo(cx + 8, 62);
      ctx.lineTo(cx + 5, 80);
      ctx.lineTo(cx - 5, 80);
      ctx.closePath();
      ctx.fill();
   }
   return new THREE.CanvasTexture(canvas);
}

interface CondorFlybyProps {
   minDelay: number;
   maxDelay: number;
}

// The patrias counterpart to the shooting star / ghost / sleigh: an Andean
// condor soaring slowly across the lower half of the sky (where the
// crimson horizon glow is bright enough for a dark silhouette to read),
// same spawn-timer + direct sprite mutation pattern as those, with a
// gentle bank to sell the glide. Slow and rare enough to be a small
// moment, not a distraction from the content.
function CondorFlyby({ minDelay, maxDelay }: CondorFlybyProps) {
   const ref = useRef<THREE.Sprite>(null);
   const texture = useMemo(() => createCondorTexture(), []);
   const flight = useRef({
      startX: 0,
      y: 0,
      z: 0,
      dir: 1,
      duration: 16,
      startedAt: -Infinity,
      nextAt: minDelay + Math.random() * (maxDelay - minDelay),
   });

   useFrame((state) => {
      const sprite = ref.current;
      if (!sprite) return;
      const material = sprite.material as THREE.SpriteMaterial;
      const t = state.clock.elapsedTime;
      const f = flight.current;
      const elapsed = t - f.startedAt;

      if (t >= f.nextAt && elapsed > f.duration) {
         f.dir = Math.random() > 0.5 ? 1 : -1;
         f.startX = f.dir === 1 ? -18 : 18;
         f.y = -2 - Math.random() * 5;
         f.z = -9 - Math.random() * 4;
         f.duration = 16 + Math.random() * 4;
         f.startedAt = t;
         f.nextAt = t + f.duration + minDelay + Math.random() * (maxDelay - minDelay);
      }

      const progress = elapsed / f.duration;
      if (progress >= 0 && progress <= 1) {
         const distance = 36;
         sprite.position.set(
            f.startX + f.dir * distance * progress,
            f.y + Math.sin(progress * Math.PI * 2) * 0.8,
            f.z
         );
         material.rotation = Math.sin(progress * Math.PI * 2) * 0.06;
         let opacity = 1;
         if (progress < 0.1) opacity = progress / 0.1;
         else if (progress > 0.85) opacity = 1 - (progress - 0.85) / 0.15;
         material.opacity = Math.max(0, opacity) * 0.92;
         sprite.visible = true;
      } else {
         sprite.visible = false;
      }
   });

   return (
      <sprite ref={ref} scale={[7.5, 2.25, 1]} visible={false}>
         <spriteMaterial map={texture} transparent opacity={0} depthWrite={false} />
      </sprite>
   );
}

const PatriasBackground = () => (
   <>
      <ConfettiLayer count={260} size={0.1} speedRange={[0.005, 0.01]} zRange={[-32, -14]} opacity={0.5} flutter={0.003} />
      <ConfettiLayer count={340} size={0.16} speedRange={[0.01, 0.018]} zRange={[-12, 8]} opacity={0.75} flutter={0.005} />
      <ConfettiLayer count={140} size={0.22} speedRange={[0.016, 0.026]} zRange={[2, 13]} opacity={0.85} flutter={0.008} />
      <CondorFlyby minDelay={22} maxDelay={45} />
   </>
);

const PatriasCanvas = () => (
   <div
      aria-hidden="true"
      className="w-full h-auto fixed inset-0 z-10 pointer-events-none bg-transparent flex"
   >
      <CanvasErrorBoundary>
         <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
            <PatriasBackground />
         </Canvas>
      </CanvasErrorBoundary>
   </div>
);

export default PatriasCanvas;
