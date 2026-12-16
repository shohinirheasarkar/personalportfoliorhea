"use client";

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Face } from "@/components/paper/agent-face";
import { Part } from "@/components/paper/part";
import { Reveal } from "@/components/reveal";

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

function Agent({
  blue,
  look,
  nervous,
  delay,
  still,
}: {
  blue: boolean;
  look: { x: number; y: number };
  nervous: boolean;
  delay: number;
  still: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 600 720"
      aria-hidden
      className="block w-full max-w-[11.5rem] overflow-visible"
      animate={still ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <image
        href="/paper/agent-orange.webp"
        width="600"
        height="720"
        style={{ opacity: blue ? 0 : 1, transition: "opacity .45s" }}
      />
      <image
        href="/paper/agent-blue.webp"
        width="600"
        height="720"
        style={{ opacity: blue ? 1 : 0, transition: "opacity .45s" }}
      />
      <Face
        x={look.x}
        y={look.y}
        mood={nervous ? "unsure" : "calm"}
        blinkDelay={delay * 3}
      />
      {nervous ? (
        <path
          d="M540 190q34 48 0 66-34-18 0-66z"
          fill="#fffdf6"
          stroke="#22262b"
          strokeWidth="6"
        />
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

  const isBlue = (index: number): boolean =>
    index < 4
      ? !(done && run.outcome === "wins")
      : done && run.outcome === "caves";

  return (
    <div>
      <div
        ref={ref}
        className="relative overflow-hidden bg-crayon-mustard px-2 pt-6 text-[#22262b] sm:px-10 sm:pt-10"
        style={{
          backgroundImage: "url(/paper/wall.webp)",
          backgroundSize: "cover",
        }}
      >
        <p className="font-heading mx-auto w-fit bg-[#fffdf6] px-5 pb-2 pt-3.5 text-center text-xl leading-tight sm:text-3xl">
          {questions[run.question]}
        </p>

        <div
          className="mx-auto mt-5 grid max-w-5xl grid-cols-5 gap-0.5 sm:gap-6"
          aria-hidden
        >
          {[0, 1, 2, 3, 4].map((index) => {
            const text = bubbleFor(index);
            const odd = index === 4;
            return (
              <div key={index} className="flex flex-col items-center">
                <div className="mb-1 flex h-10 items-end sm:h-16">
                  {text ? (
                    <motion.span
                      key={`${run.question}-${text}`}
                      initial={still ? false : { opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      className="font-heading whitespace-nowrap border-2 border-[#22262b] bg-[#fffdf6] px-1.5 pb-0.5 pt-1.5 text-xs sm:px-4 sm:pb-1 sm:pt-2.5 sm:text-xl"
                    >
                      {text}
                    </motion.span>
                  ) : null}
                </div>
                <Agent
                  blue={isBlue(index)}
                  look={
                    staring
                      ? odd
                        ? beat === 7
                          ? { x: 2, y: 12 }
                          : { x: -14, y: 0 }
                        : { x: 14, y: 0 }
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
          aria-hidden
          className="relative -mx-10 -mt-3 h-8 border-t-[3px] border-[#22262b] bg-[#fffdf6] sm:-mt-5 sm:h-14"
        />
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p
            aria-live="polite"
            className="font-heading min-h-[2.4em] text-2xl leading-[1.2] sm:min-h-[1.2em]"
          >
            {done ? outcomeText[run.outcome] : ""}
          </p>
          <p className="mt-1 text-foreground/75">
            The questions are silly, but the odds are real. They come from my
            first tests.
          </p>
        </div>
        <button
          type="button"
          onClick={askAgain}
          className="font-heading inline-flex shrink-0 cursor-pointer items-center gap-2.5 self-start bg-foreground px-6 pb-3.5 pt-4 text-lg leading-none text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <RotateCcw className="-mt-1 size-5" aria-hidden />
          Ask them something else
        </button>
      </div>
    </div>
  );
}

const blocks = ["bg-crayon-blue", "bg-crayon-mustard", "bg-crayon-orange"];

export function ThesisSection() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-16 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <Part n="01" />
          <h2
            id="thesis-heading"
            className="mt-8 font-serif text-3xl leading-tight"
          >
            My honors thesis
          </h2>
          <p className="mt-5 max-w-xl text-2xl leading-snug">
            When one AI agent disagrees with the group, does it change
            anyone&apos;s mind? Or does it just give up?
          </p>
        </Reveal>
        <Reveal className="max-w-xl space-y-4 text-lg leading-relaxed text-foreground/85 lg:pt-3">
          <p>
            People are starting to put AI agents to work in groups. If everyone
            agrees at the end, that looks great. But maybe one of them was right
            and got talked out of it.
          </p>
          <p>
            So I give five agents a hard moral question, let them talk, and see
            who changes their mind. Then I look inside the model to see whether
            giving up looks any different from being convinced.
          </p>
          <p>
            <Link
              href="https://github.com/shohinirheasarkar/AgentSwarmMorality"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-crayon-blue decoration-3 underline-offset-6 hover:decoration-foreground"
            >
              Read the research plan
            </Link>
          </p>
        </Reveal>
      </div>

      <div className="mt-12 lg:mt-16">
        <AgentTable />
      </div>

      <h3 className="mt-20 font-serif text-2xl">
        How often an undecided agent goes along with the group
      </h3>
      <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {stats.map((stat, index) => (
          <li key={stat.value}>
            <p className="font-heading text-[6.5rem] leading-[0.8]">
              {stat.value}
              <span className="text-4xl">%</span>
            </p>
            <div className="mt-3 h-6 border-2 border-foreground">
              <motion.div
                className={`h-full origin-left border-r-2 border-foreground ${blocks[index]}`}
                style={{ width: `${stat.value}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <p className="mt-3 text-lg">{stat.label}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 grid gap-4 lg:grid-cols-2 lg:gap-24">
        <p className="max-w-xl text-xl leading-relaxed">
          The strange part: the reason didn&apos;t have to be good. An empty line
          like “I have thought about this for quite a while” worked about as well.
        </p>
        <p className="max-w-xl text-foreground/75">
          These are early results from three small models and 24 dilemmas, so
          they&apos;re a lead and not a conclusion.
        </p>
      </div>
    </section>
  );
}
