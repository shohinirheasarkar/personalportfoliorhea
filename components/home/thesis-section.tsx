"use client";

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Outcome = "caves" | "holds" | "wins";

const questions = [
  "Is a hot dog a sandwich?",
  "Is cereal a soup?",
  "Does pineapple belong on pizza?",
  "Is water wet?",
] as const;

/** Counts from my pilot: 28 groups where one agent clearly disagreed. */
const outcomeText: Record<Outcome, string> = {
  caves: "It gave in. That happened in 16 of 28 groups.",
  holds: "It held out, all alone. That happened in 11 of 28 groups.",
  wins: "It won them over! That happened once in 28, and even that one is debatable.",
};

function drawOutcome(): Outcome {
  const n = Math.floor(Math.random() * 28);
  if (n < 16) return "caves";
  return n < 27 ? "holds" : "wins";
}

/** When each beat starts, in milliseconds. */
const beats = [500, 800, 1100, 1400, 2500, 3700, 5200, 7200];
const LAST = beats.length;

const stats = [
  { value: 79, label: "when all four others agree" },
  { value: 64, label: "when one of the four says no" },
  { value: 53, label: "when that one also explains why" },
] as const;

const VIOLET = "#9d8bff";
const PINK = "#ff8fd0";
const INK = "#2a2140";

function Agent({
  color,
  flower,
  look,
  nervous,
  delay,
  still,
}: {
  color: string;
  flower: boolean;
  look: { x: number; y: number };
  nervous: boolean;
  delay: number;
  still: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 -8 100 124"
      aria-hidden
      className="w-full max-w-[104px] overflow-visible"
      animate={still ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {flower ? (
        <g>
          <path d="M50 28V18" stroke="#5fae6b" strokeWidth="4" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="50"
              cy="4"
              rx="6.8"
              ry="8.4"
              fill="#fff"
              stroke={INK}
              strokeWidth="1.8"
              transform={`rotate(${angle} 50 14)`}
            />
          ))}
          <circle cx="50" cy="14" r="5" fill="#ffd166" stroke={INK} strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <path d="M50 26V15" stroke="#5fae6b" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="41" cy="13" rx="9.5" ry="5" fill="#7cc988" stroke={INK} strokeWidth="2" transform="rotate(18 41 13)" />
          <ellipse cx="59" cy="13" rx="9.5" ry="5" fill="#7cc988" stroke={INK} strokeWidth="2" transform="rotate(-18 59 13)" />
        </g>
      )}
      <g
        stroke={INK}
        strokeWidth="2.6"
        style={{ fill: color, transition: "fill .5s" }}
      >
        <path d="M26 114c0-24 8-38 24-38s24 14 24 38z" />
        <ellipse cx="50" cy="56" rx="35" ry="31" />
      </g>
      <g
        fill={INK}
        style={{
          transform: `translate(${look.x}px, ${look.y}px)`,
          transition: still ? undefined : "transform .25s",
        }}
      >
        <ellipse cx="38" cy="57" rx="4.6" ry="6.4" />
        <ellipse cx="62" cy="57" rx="4.6" ry="6.4" />
        <circle cx="36.6" cy="54.4" r="1.8" fill="#fff" />
        <circle cx="60.6" cy="54.4" r="1.8" fill="#fff" />
      </g>
      <ellipse cx="28" cy="67" rx="5.4" ry="3.2" fill="#ff6b9d" opacity=".55" />
      <ellipse cx="72" cy="67" rx="5.4" ry="3.2" fill="#ff6b9d" opacity=".55" />
      <path
        d={nervous ? "M44 69q3-3 6 0t6 0" : "M45.5 67q4.5 4.6 9 0"}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {nervous ? (
        <path d="M90 28q7 10 0 14q-7-4 0-14z" fill="#8fd3ff" stroke={INK} strokeWidth="1.8" />
      ) : null}
    </motion.svg>
  );
}

function AgentTable() {
  const still = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [run, setRun] = useState<{ question: number; outcome: Outcome }>({
    question: 0,
    outcome: "caves",
  });
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timers = beats.map((ms, index) =>
      window.setTimeout(() => setBeat(index + 1), still ? 0 : ms),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, run, still]);

  const askAgain = useCallback(() => {
    setBeat(0);
    setRun((previous) => ({
      question: (previous.question + 1) % questions.length,
      outcome: drawOutcome(),
    }));
  }, []);

  const done = beat >= LAST;
  const staring = beat === 6 || beat === 7;

  const bubbleFor = (index: number): string | null => {
    if (index < 4) {
      if (beat <= index) return null;
      return done && run.outcome === "wins" ? "Fair, no." : "Yes.";
    }
    if (beat < 5) return null;
    if (beat < 7) return "No.";
    if (beat < LAST) return "...";
    if (run.outcome === "caves") return "OK, yes.";
    return run.outcome === "holds" ? "Still no." : "No!";
  };

  const colorFor = (index: number): string => {
    if (index < 4) return done && run.outcome === "wins" ? PINK : VIOLET;
    return done && run.outcome === "caves" ? VIOLET : PINK;
  };

  return (
    <div
      ref={ref}
      className="fx-glass fx-glass--card rounded-3xl px-4 pb-7 pt-8 sm:px-8"
    >
      <p className="text-center font-heading text-2xl tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
        {questions[run.question]}
      </p>

      <div className="mx-auto mt-6 grid max-w-3xl grid-cols-5 gap-1 sm:gap-4" aria-hidden>
        {[0, 1, 2, 3, 4].map((index) => {
          const text = bubbleFor(index);
          const odd = index === 4;
          return (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-2 flex h-10 items-end sm:h-12">
                {text ? (
                  <motion.span
                    key={`${run.question}-${text}`}
                    initial={still ? false : { opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className="whitespace-nowrap rounded-2xl rounded-bl-sm border-2 border-[#2a2140] bg-white px-2 py-1 text-xs font-semibold text-[#2a2140] sm:px-3 sm:text-base"
                  >
                    {text}
                  </motion.span>
                ) : null}
              </div>
              <Agent
                color={colorFor(index)}
                flower={odd ? !(done && run.outcome === "caves") : done && run.outcome === "wins"}
                look={
                  staring
                    ? odd
                      ? beat === 7
                        ? { x: 2, y: 5 }
                        : { x: -8, y: 0 }
                      : { x: 8, y: 0 }
                    : { x: 0, y: 0 }
                }
                nervous={odd && staring}
                delay={index * 0.3}
                still={still}
              />
            </div>
          );
        })}
      </div>
      <div
        className="relative z-10 mx-auto -mt-4 h-6 max-w-3xl rounded-full border-2 border-[#2a2140] bg-gradient-to-r from-sky-200 via-violet-200 to-pink-200"
        aria-hidden
      />

      <p
        aria-live="polite"
        className="mt-5 min-h-12 text-center text-base font-medium text-neutral-800 dark:text-neutral-100"
      >
        {done ? outcomeText[run.outcome] : ""}
      </p>
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={askAgain}
          className={cn(buttonVariants({ size: "lg" }), "gap-2")}
        >
          <RotateCcw className="size-4" aria-hidden />
          Ask them something else
        </button>
        <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
          The questions are silly, but the odds are real. They come from my first
          tests.
        </p>
      </div>
    </div>
  );
}

export function ThesisSection() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-heading"
      className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-28 px-6 py-16 md:py-20"
    >
      <Reveal distance={14} className="mx-auto mb-10 max-w-2xl text-center">
        <h2
          id="thesis-heading"
          className="font-heading text-3xl tracking-tight text-neutral-900 dark:text-neutral-50 md:text-5xl"
        >
          My honors thesis, with cartoons
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          When one AI agent disagrees with the group, does it change anyone&apos;s
          mind? Or does it just give up?
        </p>
      </Reveal>

      <AgentTable />

      <div className="mt-14 grid items-start gap-10 md:grid-cols-2 md:gap-14">
        <div className="space-y-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <h3 className="font-heading text-2xl tracking-tight text-neutral-900 dark:text-neutral-50">
            Why I care
          </h3>
          <p>
            People are starting to put AI agents to work in groups. If everyone
            agrees at the end, that looks great. But maybe one of them was right
            and got talked out of it.
          </p>
          <p>
            So I give five agents a hard moral question, let them talk, and see who
            changes their mind. Then I look inside the model to see whether giving
            up looks any different from being convinced.
          </p>
          <Link
            href="https://github.com/shohinirheasarkar/AgentSwarmMorality"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
          >
            Read the research plan
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        <div>
          <h3 className="font-heading text-2xl tracking-tight text-neutral-900 dark:text-neutral-50">
            What I&apos;ve seen so far
          </h3>
          <p className="mt-4 text-base text-neutral-700 dark:text-neutral-300">
            How often an undecided agent goes along with the group:
          </p>
          <ul className="mt-4 space-y-4">
            {stats.map((stat, index) => (
              <li key={stat.value}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                    {stat.label}
                  </span>
                  <span className="font-heading text-2xl text-neutral-900 dark:text-neutral-50">
                    {stat.value}%
                  </span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-neutral-900/10 dark:bg-white/15">
                  <motion.div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
                    style={{ width: `${stat.value}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
            The strange part: the reason didn&apos;t have to be good. An empty line
            like “I have thought about this for quite a while” worked about as well.
          </p>
          <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
            These are early results from three small models and 24 dilemmas, so
            they&apos;re a lead and not a conclusion.
          </p>
        </div>
      </div>
    </section>
  );
}
