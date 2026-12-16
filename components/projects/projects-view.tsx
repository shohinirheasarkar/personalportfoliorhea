"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import {
  OrganizedProjectGrids,
  ProjectsDeckLayout,
  useProjectDeck,
} from "@/components/projects/project-deck-reveal";
import { Input } from "@/components/ui/input";
import {
  projectSectionLabels,
  projectSectionOrder,
  projects,
  type ProjectSection,
} from "@/data/projects";
import {
  buildFilterChips,
  filterProjects,
  type FilterChip,
} from "@/lib/project-filters";
import { cn } from "@/lib/utils";

const filterChips = buildFilterChips();

function FilterChipButton({
  chip,
  isActive,
  onToggle,
}: {
  chip: FilterChip;
  isActive: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <motion.button
      type="button"
      layout
      onClick={() => onToggle(chip.id)}
      className={cn(
        "shrink-0 cursor-pointer border px-3.5 py-2 text-base transition-colors",
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-sheet text-foreground/80 hover:border-foreground",
      )}
      whileTap={{ scale: 0.97 }}
    >
      {chip.label}
    </motion.button>
  );
}

export function ProjectsView() {
  const [query, setQuery] = useState("");
  const [activeFilterIds, setActiveFilterIds] = useState<Set<string>>(
    () => new Set(),
  );
  const prefersReducedMotion = useReducedMotion();

  const hasFilters = activeFilterIds.size > 0;
  const deckEnabled = !query && !hasFilters;

  const { phase, skipDeck, deckActive } = useProjectDeck(deckEnabled);

  const filtered = useMemo(
    () => filterProjects(projects, query, activeFilterIds),
    [query, activeFilterIds],
  );

  const featuredFiltered = useMemo(
    () =>
      filtered
        .filter((project) => project.featured)
        .sort((a, b) => b.year - a.year),
    [filtered],
  );

  const nonFeaturedFiltered = useMemo(
    () =>
      filtered
        .filter((project) => !project.featured)
        .sort((a, b) => b.year - a.year),
    [filtered],
  );

  const bySection = useMemo(
    () =>
      projectSectionOrder.map((section) => ({
        section,
        projects: nonFeaturedFiltered.filter((p) => p.section === section),
      })),
    [nonFeaturedFiltered],
  );

  const deckProjects = useMemo(() => [...filtered], [filtered]);

  const toggleFilter = (id: string) => {
    if (id === "all") {
      setActiveFilterIds(new Set());
      return;
    }

    setActiveFilterIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jumpToSection = (section: ProjectSection) => {
    skipDeck();
    requestAnimationFrame(() => {
      document
        .getElementById(`projects-section-${section}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const isAllActive = activeFilterIds.size === 0;
  const showFeatured = featuredFiltered.length > 0;
  const showGrouped =
    nonFeaturedFiltered.length > 0 && !hasFilters && !query;

  const showDeck = deckActive && deckEnabled && filtered.length > 0;

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-6 lg:px-10 lg:pt-10">
      <header className="flex flex-col gap-8 lg:min-h-[27rem] lg:flex-row lg:gap-12">
        <h1 className="font-heading text-6xl uppercase leading-none lg:sideways lg:text-[5.25rem] lg:tracking-[0.06em]">
          Projects
        </h1>
        <div className="flex flex-1 flex-col justify-between gap-10 lg:py-2">
          <div>
            <p className="font-serif text-2xl leading-tight">
              Agents, brains, satellites
              <br />
              and a telescope
            </p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/85">
              Most of these come with slides, papers or code you can open.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-6">
            {projectSectionOrder.map((section) => (
              <li key={section}>
                <button
                  type="button"
                  onClick={() => jumpToSection(section)}
                  className="group w-full cursor-pointer text-left focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <Image
                    src={`/paper/spot-${section}.webp`}
                    alt=""
                    width={180}
                    height={180}
                    unoptimized
                    className="wobble w-full"
                  />
                  <span className="mt-2 block leading-tight underline-offset-4 group-hover:underline">
                    {projectSectionLabels[section]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1] as const,
        }}
        className="mt-14 space-y-5 border-y border-foreground/25 py-6"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"
            aria-hidden
          />
          <Input
            type="search"
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 border-input bg-sheet pl-10 text-base text-foreground placeholder:text-foreground/60 md:text-base"
            aria-label="Search projects"
          />
        </div>

        <div className="space-y-2">
          <motion.div
            layout
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filterChips.map((chip) => (
              <FilterChipButton
                key={chip.id}
                chip={chip}
                isActive={
                  chip.kind === "all"
                    ? isAllActive
                    : activeFilterIds.has(chip.id)
                }
                onToggle={toggleFilter}
              />
            ))}
          </motion.div>
        </div>

        <motion.p
          layout
          className="font-mono text-xs text-neutral-500 dark:text-neutral-400"
        >
          {filtered.length} project{filtered.length === 1 ? "" : "s"} shown
          {showDeck ? " · shuffling into view" : ""}
        </motion.p>
      </motion.div>

      <section className="mt-14 md:mt-16" aria-label="Project listings">
        {showDeck ? (
          <h2 className="sr-only">Shuffling project cards</h2>
        ) : null}

        <ProjectsDeckLayout
          deckActive={showDeck}
          deckPhase={phase}
          featured={featuredFiltered}
          bySection={bySection}
          showFeatured={showFeatured}
          deckProjects={deckProjects}
          onSkipDeck={skipDeck}
          organized={
            <>
              {!showDeck ? (
                <h2 className="font-heading mb-8 text-4xl text-foreground md:text-5xl">
                  {showGrouped && showFeatured ? "Start here" : "All projects"}
                </h2>
              ) : null}

              <OrganizedProjectGrids
                featured={featuredFiltered}
                bySection={bySection}
                showFeatured={showFeatured}
                showGrouped={showGrouped}
                filteredNonFeatured={nonFeaturedFiltered}
                filteredAll={filtered}
                showFeaturedSection={showGrouped}
                hasFilters={hasFilters}
                query={query}
                emptyMessage="No projects match your search or filters. Try clearing a filter or different keywords."
                animateEntrance={false}
              />
            </>
          }
        />
      </section>
    </div>
  );
}
