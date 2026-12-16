import { Part } from "@/components/paper/part";
import { Reveal } from "@/components/reveal";
import { timelineEntries } from "@/data/timeline";

export function TimelineSection() {
  return (
    <section
      id="experience"
      aria-labelledby="timeline-heading"
      className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:py-28"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Part n="03" />
        <h2 id="timeline-heading" className="mt-8 font-serif text-3xl leading-tight">
          Where I&apos;ve worked
        </h2>
        <div aria-hidden className="mt-8 h-9 w-12 bg-crayon-mustard" />
      </div>

      <ol>
        {timelineEntries.map((entry) => (
          <Reveal
            key={entry.id}
            as="li"
            className="grid gap-x-10 gap-y-3 border-t border-foreground/25 py-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]"
          >
            <div>
              <h3 className="font-heading text-[1.65rem] leading-[1.15]">
                {entry.organization}
              </h3>
              <p className="mt-2 text-foreground/80">{entry.role}</p>
              <p className="mt-1 font-serif text-foreground/80">{entry.date}</p>
            </div>
            <div className="space-y-3 text-lg leading-relaxed text-foreground/85">
              {entry.description ? <p>{entry.description}</p> : null}
              {entry.highlights?.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
