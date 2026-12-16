"use client";

import {
  motion,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, type RefObject } from "react";

const INK = "#22262b";

/** Spring values that lean toward the pointer, for eyes that follow you around. */
export function useWatchPointer(ref: RefObject<Element | null>, reach = 13) {
  const still = useReducedMotion();
  const x = useSpring(0, { stiffness: 140, damping: 18 });
  const y = useSpring(0, { stiffness: 140, damping: 18 });

  useEffect(() => {
    if (still) return;
    const onMove = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const far = Math.max(1, Math.hypot(dx, dy));
      const pull = Math.min(1, far / 260) * reach;
      x.set((dx / far) * pull);
      y.set((dy / far) * pull);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reach, ref, still, x, y]);

  return { x, y };
}

type FaceProps = {
  /** Where the pupils sit, in the 600 by 720 drawing. */
  x?: number | MotionValue<number>;
  y?: number | MotionValue<number>;
  mood?: "calm" | "unsure";
  blinkDelay?: number;
  mouth?: boolean;
};

/** Eyes, brows and mouth, drawn live on top of the crayon art. */
export function Face({
  x = 0,
  y = 0,
  mood = "calm",
  blinkDelay = 0,
  mouth = true,
}: FaceProps) {
  const numeric = typeof x === "number" && typeof y === "number";
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path
        d={
          mood === "unsure"
            ? "M196 316q22-22 54-20M404 322q-26-18-56-8"
            : "M200 322q20-15 46-11M400 322q-20-15-46-11"
        }
        stroke={INK}
        strokeWidth="6"
        opacity=".8"
      />
      <g className="eyes-blink" style={{ animationDelay: `${blinkDelay}s` }}>
        {[238, 362].map((cx) => (
          <path
            key={cx}
            d={`M${cx - 33} 377c4-31 56-36 66-2 2 34-58 40-66 2z`}
            fill="#fffdf6"
            stroke={INK}
            strokeWidth="5"
          />
        ))}
        <motion.g
          animate={numeric ? { x: x as number, y: y as number } : undefined}
          style={
            numeric
              ? undefined
              : { x: x as MotionValue<number>, y: y as MotionValue<number> }
          }
          transition={{ duration: 0.28 }}
        >
          {[238, 362].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="376" rx="17" ry="20" fill={INK} />
              <circle cx={cx - 5} cy="368" r="5.5" fill="#fff" />
            </g>
          ))}
        </motion.g>
      </g>
      {mouth ? (
        <path
          d={
            mood === "unsure"
              ? "M276 458q12-12 24 0t26-2"
              : "M270 452q32 18 62-4"
          }
          stroke={INK}
          strokeWidth="7"
        />
      ) : null}
    </g>
  );
}

/** An agent peeking over the bottom edge, with an optional crayon wall behind. */
export function PeekingAgent({
  className,
  wall = false,
}: {
  className?: string;
  wall?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { x, y } = useWatchPointer(ref);
  return (
    <div
      ref={ref}
      aria-hidden
      className={className}
      style={
        wall
          ? {
              backgroundImage: "url(/paper/wall.webp)",
              backgroundSize: "cover",
            }
          : undefined
      }
    >
      <svg
        viewBox="0 0 1100 760"
        preserveAspectRatio="xMidYMax meet"
        className="absolute inset-x-0 bottom-0 h-[92%] w-full"
      >
        <image href="/paper/peek.webp" width="1100" height="760" />
        <g transform="translate(-20 -110) scale(1.9)">
          <Face x={x} y={y} mouth={false} />
        </g>
      </svg>
    </div>
  );
}
