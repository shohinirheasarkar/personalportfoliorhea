import { PeekingAgent } from "@/components/paper/agent-face";

export function ResearchHero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 pb-8 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-10 lg:pt-10">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:justify-start lg:gap-12">
        <h1 className="font-heading text-6xl uppercase leading-none lg:sideways lg:text-[5.25rem] lg:tracking-[0.06em]">
          Research
        </h1>
        <div className="flex flex-col justify-end lg:pb-4">
          <p className="font-serif text-2xl leading-tight">
            AI safety and
            <br />
            interpretability
          </p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/85">
            I want to know why AI agents do what they do, especially in groups. I
            got here by way of science: I used machine learning on brain cells,
            satellites, telescopes and hip pain. Now I want to open up the models
            themselves and understand how they think.
          </p>
        </div>
      </div>
      <PeekingAgent wall className="relative min-h-[20rem] overflow-hidden sm:min-h-[26rem] lg:min-h-[34rem]" />
    </section>
  );
}
