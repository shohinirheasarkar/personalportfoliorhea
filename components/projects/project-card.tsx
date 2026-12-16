"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FileText, Play } from "lucide-react";

import { GitHubIcon } from "@/components/icons/social-icons";
import { buttonVariants } from "@/components/ui/button";
import type {
  Project,
  ProjectLink,
  ProjectLinkType,
  ProjectSection,
} from "@/data/projects";
import { cn } from "@/lib/utils";

const sectionBlock: Record<ProjectSection, string> = {
  agents: "bg-crayon-pink",
  health: "bg-crayon-orange",
  satellite: "bg-crayon-blue",
  neuroscience: "bg-crayon-mustard",
  science: "bg-crayon-mustard",
  personal: "bg-crayon-green",
};

function linkIcon(type: ProjectLinkType) {
  switch (type) {
    case "repo":
      return <GitHubIcon className="size-3.5" />;
    case "demo":
      return <Play className="size-3.5" aria-hidden />;
    default:
      return <FileText className="size-3.5" aria-hidden />;
  }
}

function ProjectLinkButtons({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Link
          key={`${link.type}-${link.href}`}
          href={link.href}
          target={link.href.startsWith("/") ? undefined : "_blank"}
          rel={
            link.href.startsWith("/") ? undefined : "noopener noreferrer"
          }
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "border-white/70 bg-white/50 text-neutral-800 hover:bg-white/80 dark:border-white/15 dark:bg-white/8 dark:text-neutral-200 dark:hover:bg-white/12",
          )}
        >
          {linkIcon(link.type)}
          {link.label}
          {link.href.startsWith("http") ? (
            <ExternalLink className="size-3 opacity-50" aria-hidden />
          ) : null}
        </Link>
      ))}
    </div>
  );
}

export type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  /** Deck shuffle: compact stacked look */
  deckMode?: boolean;
  deckIndex?: number;
  className?: string;
  /** Skip entrance animation when parent handles it */
  disableReveal?: boolean;
};

export function ProjectCard({
  project,
  featured = false,
  deckMode = false,
  deckIndex = 0,
  className,
  disableReveal = false,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const cardInner = (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden border border-border bg-sheet p-6 transition-colors group-hover:border-foreground",
        deckMode && "h-[210px] border-foreground/40 p-5",
      )}
    >
      <span
        aria-hidden
        className={cn("absolute right-0 top-0 h-6 w-16", sectionBlock[project.section])}
      />
      <Image
        src={`/paper/spot-${project.section}.webp`}
        alt=""
        width={120}
        height={120}
        unoptimized
        className={cn("wobble -ml-2 size-28", deckMode && "size-16")}
      />
      <h3
        className={cn(
          "font-heading mt-4 text-[1.7rem] leading-[1.12] text-foreground",
          deckMode && "mt-2 line-clamp-2 text-xl",
        )}
      >
        {project.title}
      </h3>
      <p className={cn("mt-2 font-serif text-foreground/80", deckMode && "hidden")}>
        {project.organization}
        <br />
        {project.period}
        {project.status === "in-progress" ? ", in progress" : ""}
      </p>

      {!deckMode ? (
        <>
          <p className="mt-4 leading-relaxed text-foreground/85">
            {project.description}
          </p>
          <ul className="mb-5 mt-4 flex-1 space-y-2">
            {project.highlights.slice(0, featured ? 3 : 2).map((item) => (
              <li key={item} className="flex gap-3 leading-snug text-foreground/85">
                <span
                  className={cn("mt-1.5 h-2 w-3 shrink-0", sectionBlock[project.section])}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-[15px] text-foreground/70">
            {project.techStack.slice(0, 5).join(", ")}
          </p>
          {project.links.length > 0 ? (
            <div className="mt-5">
              <ProjectLinkButtons links={project.links} />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );

  const wrapperClass = cn("group relative h-full", className);

  if (disableReveal || prefersReducedMotion) {
    return (
      <motion.article
        className={wrapperClass}
        style={
          deckMode
            ? {
                zIndex: 40 - deckIndex,
                rotate: (deckIndex - 2) * 4,
              }
            : undefined
        }
      >
        {cardInner}
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={false}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={wrapperClass}
      style={
        deckMode
          ? {
              zIndex: 40 - deckIndex,
              rotate: (deckIndex - 2) * 4,
            }
          : undefined
      }
    >
      {cardInner}
    </motion.article>
  );
}
