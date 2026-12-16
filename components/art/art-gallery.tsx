"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { ArtCard } from "@/components/art/art-card";
import { ArtLightbox } from "@/components/art/art-lightbox";
import { artworks, type Artwork } from "@/data/art";

export function ArtGallery() {
  const [selected, setSelected] = useState<Artwork | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-10 pb-24 pt-8 md:pt-12">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-12 max-w-2xl md:mb-14"
        >
            <h1 className="font-heading text-5xl leading-[1.05] text-foreground md:text-7xl">
            Paintings & creative work
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
            A digital diary of all of my artwork!
          </p>
        </motion.header>

        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          {artworks.map((artwork, index) => (
            <ArtCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </ul>
      </section>

      <ArtLightbox
        artwork={selected}
        artworks={artworks}
        onClose={() => setSelected(null)}
        onNavigate={setSelected}
      />
    </>
  );
}
