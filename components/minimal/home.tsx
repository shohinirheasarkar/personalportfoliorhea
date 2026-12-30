"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  experiences,
  honors,
  leadership,
  person,
  projects,
  projectTags,
  publications,
  skills,
  type Experience,
  type Project,
  type ProjectTag,
} from "@/data/cv";

import { jokes } from "@/data/jokes";

import { DrawnFigure } from "./drawn-figures";
import s from "./minimal.module.css";

/** Renders **key** spans as highlighted bold text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  let k = 0;
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          const idx = k++;
          return (
            <strong key={i} className={s.key} style={{ "--i": idx } as React.CSSProperties}>
              {p.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function ExperienceItem({ item, index }: { item: Experience; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = `exp-${item.id}`;

  return (
    <li
      className={s.exp}
      data-open={open || undefined}
      style={{ "--n": index } as React.CSSProperties}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className={s.tick} aria-hidden />
      <button
        type="button"
        className={s.expHead}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <span className={s.expOrg}>{item.org}</span>
        <span className={s.expDates}>{item.dates}</span>
        <span className={s.expRole}>
          {item.role}, {item.place}
        </span>
      </button>
      <ul className={s.bullets}>
        {item.bullets.map((b) => (
          <li key={b}>
            <Rich text={b} />
          </li>
        ))}
      </ul>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="more"
            className={s.more}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 0.8, 0.3, 1] }}
          >
            <ul className={s.bullets}>
              {item.details.map((d) => (
                <li key={d}>
                  <Rich text={d} />
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function Figure({ fig }: { fig: Project["figure"] }) {
  return (
    <figure className={s.figure}>
      <div className={s.figFrame}>
        <DrawnFigure name={fig.name} />
      </div>
    </figure>
  );
}

function PaperIcon() {
  return (
    <svg className={s.paperIcon} viewBox="0 0 16 20" aria-hidden>
      <path d="M2 1h8l4 4v14H2z" fill="#fffdf8" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 1v4h4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M5 9h6M5 12h6M5 15h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function TitleLinks({ p }: { p: Project }) {
  return (
    <>
      {p.links.map((l) => (
        <a key={l.href} className={s.titleLink} href={l.href} target="_blank" rel="noreferrer">
          {l.label === "Paper" && <PaperIcon />}
          {l.label}
          <span aria-hidden> ↗</span>
        </a>
      ))}
    </>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <p className={s.cardMeta}>
      {p.status && <span className={s.status}>{p.status}</span>}
      {p.context}
      <span className={s.dot} aria-hidden>
        ·
      </span>
      {p.period}
    </p>
  );
}

function Stats({ p }: { p: Project }) {
  if (!p.stats) return null;
  return (
    <dl className={s.stats}>
      {p.stats.map((st) => (
        <div key={st.value}>
          <dt>{st.value}</dt>
          <dd>{st.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: (id: string) => void }) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className={s.card}
    >
      <button type="button" className={s.figButton} onClick={() => onOpen(p.id)} aria-label={`Open ${p.title}`}>
        <Figure fig={p.figure} />
        <span className={s.expand} aria-hidden>
          Expand ⤢
        </span>
      </button>
      <div className={s.cardBody}>
        <h3 className={s.cardTitle}>
          {p.title}
          <TitleLinks p={p} />
        </h3>
        <Meta p={p} />
        <p className={s.cardSummary}>{p.summary}</p>
        <Stats p={p} />
        <button type="button" className={s.more} onClick={() => onOpen(p.id)}>
          Read more
        </button>
      </div>
    </motion.article>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className={s.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-${p.id}`}
        className={s.dialog}
        initial={reduce ? false : { opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className={s.close} onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className={s.dialogFig}>
          <DrawnFigure name={p.figure.name} />
        </div>
        <div className={s.dialogBody}>
          <h3 id={`modal-${p.id}`} className={s.dialogTitle}>
            {p.title}
          </h3>
          <Meta p={p} />
          <p className={s.dialogSummary}>{p.summary}</p>
          <Stats p={p} />
          {p.note && <p className={s.note}>{p.note}</p>}
          {p.links.length > 0 && (
            <p className={s.dialogLinks}>
              <TitleLinks p={p} />
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function JokeCard() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setI((cur) => {
      if (jokes.length < 2) return cur;
      let n = cur;
      while (n === cur) n = Math.floor(Math.random() * jokes.length);
      return n;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(next, 9000);
    return () => window.clearInterval(t);
  }, [paused, next]);

  const joke = jokes[i];
  return (
    <section
      className={`${s.panel} ${s.after} ${s.joke}`}
      aria-labelledby="joke-h"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h2 id="joke-h" className={s.h2}>
        Tell me a joke
      </h2>
      <div className={s.jokeBody} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className={s.setup}>{joke.setup}</p>
            <motion.p
              className={s.punch}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.3 }}
            >
              {joke.punchline}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
      <button type="button" className={s.chip} onClick={next}>
        Another one
      </button>
    </section>
  );
}

export function MinimalHome() {
  const [tag, setTag] = useState<ProjectTag | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const openProject = projects.find((p) => p.id === openId) ?? null;
  const closeModal = useCallback(() => setOpenId(null), []);
  const shown = useMemo(
    () => (tag === "All" ? projects : projects.filter((p) => p.tags.includes(tag))),
    [tag],
  );
  const counts = useMemo(() => {
    const c = new Map<string, number>();
    for (const t of projectTags) c.set(t, projects.filter((p) => p.tags.includes(t)).length);
    return c;
  }, []);

  return (
    <div className={`${s.page} ${s.laid} ${openProject ? s.blurred : ""}`}>
      <header className={s.header}>
        <h1 className={s.name}>{person.name}</h1>
        <div className={s.ornament} aria-hidden>
          <span className={s.rule} />
          <span className={s.sig}>s.r.s</span>
          <span className={s.rule} />
        </div>
        <p className={s.contact}>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <span className={s.dot} aria-hidden>·</span>
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span className={s.dot} aria-hidden>·</span>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
        <p className={s.tagline}>
          <strong>{person.greeting}</strong> {person.tagline}
        </p>
        <p className={s.edu}>
          <strong>{person.education.school}</strong>
          <br />
          {person.education.parts.map((part, i) => (
            <Fragment key={part}>
              {i > 0 && (
                <span className={s.dot} aria-hidden>
                  ·
                </span>
              )}
              {part}
            </Fragment>
          ))}
        </p>
      </header>

      <section className={s.pubs} aria-labelledby="pubs-h">
        <h2 id="pubs-h" className={s.h2}>
          Publications
        </h2>
        <ol className={s.pubList}>
          {publications.map((p, i) => (
            <li key={p.id}>
              <span className={s.pubNum}>[{i + 1}]</span>
              <span>
                {p.authors.split("S. Sarkar").map((seg, j, arr) => (
                  <Fragment key={j}>
                    {seg}
                    {j < arr.length - 1 && <strong>S. Sarkar</strong>}
                  </Fragment>
                ))}
                {p.authors.endsWith(".") ? " " : ". "}
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer">
                    “{p.title}.”
                  </a>
                ) : (
                  <>“{p.title}.”</>
                )}{" "}
                <em>{p.venue}.</em> <span className={s.pubNote}>{p.note}.</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className={s.columns}>
        <div className={s.leftCol}>
          <section className={s.panel} aria-labelledby="exp-h">
            <h2 id="exp-h" className={s.h2}>
              Past Experiences
            </h2>
            <p className={s.hint}>Hover or tap for details</p>
            <ol className={s.timeline}>
              {experiences.map((e, i) => (
                <ExperienceItem key={e.id} item={e} index={i} />
              ))}
            </ol>
          </section>

          <section className={`${s.panel} ${s.after}`} aria-labelledby="hon-h">
            <h2 id="hon-h" className={s.h2}>
              Honors &amp; Awards
            </h2>
            <ul className={s.plainList}>
              {honors.map((h) => (
                <li key={h.title}>
                  <p className={s.rowTitle}>{h.title}</p>
                  <p className={s.rowMeta}>
                    {h.org}
                    <span className={s.dot} aria-hidden>
                      ·
                    </span>
                    {h.date}
                  </p>
                  <p className={s.rowText}>{h.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${s.panel} ${s.after}`} aria-labelledby="lead-h">
            <h2 id="lead-h" className={s.h2}>
              Leadership
            </h2>
            <ul className={s.plainList}>
              {leadership.map((l) => (
                <li key={l.title}>
                  <p className={s.rowHead}>
                    <span>
                      <strong>{l.title}</strong>, <em>{l.role}</em>
                    </span>
                  </p>
                  <p className={s.rowText}>{l.text}</p>
                </li>
              ))}
            </ul>
            <dl className={s.skills}>
              {Object.entries(skills).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <JokeCard />
        </div>

        <section className={`${s.panel} ${s.projectsPanel}`} aria-labelledby="proj-h">
          <div className={s.projHead}>
            <h2 id="proj-h" className={s.h2}>
              Projects
            </h2>
            <p className={s.count} aria-live="polite">
              {shown.length} of {projects.length}
            </p>
          </div>
          <div className={s.filters} role="group" aria-label="Filter projects by keyword">
            <button
              type="button"
              aria-pressed={tag === "All"}
              className={s.chip}
              onClick={() => setTag("All")}
            >
              All
            </button>
            {projectTags.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tag === t}
                className={s.chip}
                onClick={() => setTag(tag === t ? "All" : t)}
              >
                {t} <span className={s.chipN}>{counts.get(t)}</span>
              </button>
            ))}
          </div>
          <motion.div layout className={s.grid}>
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p) => (
                <ProjectCard key={p.id} p={p} onOpen={setOpenId} />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>

      <AnimatePresence>
        {openProject && <ProjectModal key={openProject.id} p={openProject} onClose={closeModal} />}
      </AnimatePresence>

      <footer className={s.footer}>
        <p>
          Last updated December 2026.
        </p>
      </footer>
    </div>
  );
}
