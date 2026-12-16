"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Part } from "@/components/paper/part";
import { Reveal } from "@/components/reveal";
import { HEADSHOT_CAPTIONS, showSiteToast } from "@/lib/easter-eggs";

const places = [
  { block: "bg-crayon-pink", label: "Hip pain", where: "UCSF" },
  { block: "bg-crayon-green", label: "Brain cells", where: "Army Research Laboratory" },
  { block: "bg-crayon-blue", label: "Satellites", where: "Amazon Project Leo" },
  { block: "bg-crayon-orange", label: "Telescopes", where: "UChicago and Fermilab" },
  { block: "bg-crayon-mustard", label: "Qubits", where: "Berkeley Lab" },
] as const;

export function AboutSection() {
  const [caption, setCaption] = useState(0);

  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-24 lg:px-10 lg:py-28"
    >
      <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
        <div aria-hidden className="absolute -left-4 -top-4 h-7 w-44 bg-crayon-green sm:-left-6" />
        <button
          type="button"
          onClick={() => {
            const next = (caption + 1) % HEADSHOT_CAPTIONS.length;
            setCaption(next);
            showSiteToast(HEADSHOT_CAPTIONS[next]!);
          }}
          aria-label="Portrait, click for a surprise"
          className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          <Image
            src="/headshot.png"
            alt="Portrait of Rhea Sarkar"
            fill
            sizes="(max-width: 1024px) 90vw, 450px"
            className="object-cover"
          />
        </button>
        <div aria-hidden className="absolute -bottom-4 -right-3 h-12 w-16 bg-crayon-green sm:-right-5" />
      </Reveal>

      <div>
        <Part n="02" />
        <h2 id="about-heading" className="mt-8 font-serif text-3xl leading-tight">
          How I got here
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85">
          I started out using machine learning to study other things. Now I want to
          open up the models themselves and understand how they think.
        </p>
        <ul className="mt-8 max-w-xl">
          {places.map((place) => (
            <li
              key={place.label}
              className="flex items-center gap-4 border-t border-foreground/20 py-3 last:border-b"
            >
              <span aria-hidden className={`h-5 w-8 shrink-0 ${place.block}`} />
              <span className="font-heading pt-1 text-xl">{place.label}</span>
              <span className="ml-auto text-right text-foreground/75">{place.where}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          <Link href="/projects" className="underline decoration-crayon-blue decoration-3 underline-offset-6 hover:decoration-foreground">
            See my projects
          </Link>
          <Link href="/resume" className="underline decoration-crayon-blue decoration-3 underline-offset-6 hover:decoration-foreground">
            Read my resume
          </Link>
        </p>
      </div>
    </section>
  );
}
