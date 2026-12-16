"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

import { Face, useWatchPointer } from "@/components/paper/agent-face";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const still = useReducedMotion();
  const art = useRef<HTMLDivElement>(null);
  const { x, y } = useWatchPointer(art, 14);

  return (
    <section className="relative mx-auto grid w-full max-w-7xl gap-x-8 gap-y-8 px-6 pb-16 pt-6 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)_auto] lg:px-10 lg:pb-14 lg:pt-10">
      <div className="order-3 flex flex-col justify-between gap-10 lg:order-1">
        <p className="hidden font-serif text-2xl leading-tight lg:block">
          Shohini Rhea
          <br />
          Sarkar
        </p>
        <div>
          <p className="text-lg leading-relaxed text-foreground/85">
            {profile.positioning}
          </p>
          <p className="font-heading mt-7 text-xl leading-snug">
            Computer science
            <br />
            University of Maryland
          </p>
        </div>
      </div>

      <div className="order-1 flex flex-col items-center justify-end lg:order-2">
        <motion.div
          ref={art}
          initial={still ? false : { opacity: 0, scale: 0.96, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease }}
          className="relative w-full max-w-[min(35rem,62svh)]"
        >
          <svg
            viewBox="0 0 1040 1000"
            role="img"
            aria-label="A crayon drawing of a small AI agent with a flower on its head. A label by its mouth says it says yes. A label by its head says it might still think no."
            className="w-full overflow-visible"
          >
            <defs>
              <linearGradient id="hero-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset=".86" stopColor="#fff" />
                <stop offset=".99" stopColor="#000" />
              </linearGradient>
              <mask id="hero-mask">
                <rect width="1040" height="1000" fill="url(#hero-fade)" />
              </mask>
            </defs>
            <image
              href="/paper/hero.webp"
              width="1040"
              height="1000"
              mask="url(#hero-mask)"
            />
            <g transform="translate(160 64) scale(1.3)">
              <Face x={x} y={y} />
            </g>
            <motion.g
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="hidden text-foreground sm:block"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
            >
              <circle cx="760" cy="330" r="7" fill="currentColor" />
              <path d="M760 330L960 212h86" />
              <circle cx="612" cy="660" r="7" fill="currentColor" />
              <path d="M612 660L930 800h116" />
              <g
                stroke="none"
                fill="currentColor"
                fontSize="29"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <text x="962" y="192">
                  thinks no?
                </text>
                <text x="942" y="782">
                  says yes
                </text>
              </g>
            </motion.g>
          </svg>
        </motion.div>
        <h1 className="font-heading -mt-2 text-center text-[clamp(2.9rem,6.4vw,5.25rem)] uppercase leading-none">
          {profile.headline}
        </h1>
      </div>

      <div className="order-2 flex items-start justify-between lg:order-3 lg:flex-col lg:items-end">
        <p className="font-heading text-2xl leading-tight lg:sideways lg:text-[2rem] lg:uppercase lg:leading-[1.55] lg:tracking-[0.06em]">
          Why do AI agents
          <br />
          do what they do?
        </p>
        <Link
          href="#thesis"
          aria-label="Go to my honors thesis"
          className="block h-12 w-20 shrink-0 bg-crayon-blue transition-transform hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:h-14 lg:w-24"
        />
      </div>
    </section>
  );
}
