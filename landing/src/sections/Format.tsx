import { rounds } from "@/content";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { container } from "@/components/styles";

type Round = (typeof rounds)[number];

function RoundCard({ round }: { round: Round }) {
  const dark = round.dark;
  return (
    <article
      className={`card-lift relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 sm:p-8 ${
        dark
          ? "border-coal bg-coal text-paper"
          : "border-line bg-surface text-ink"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-3 right-5 font-display text-[88px] leading-none font-extrabold tabular-nums select-none ${
          dark ? "text-white/[0.07]" : "text-ink/[0.05]"
        }`}
      >
        {round.index}
      </span>

      <p
        className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${
          dark ? "text-white/50" : "text-muted"
        }`}
      >
        {round.tag}
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-[28px]">
        {round.title}
      </h3>
      <p
        className={`mt-3 max-w-md leading-relaxed ${
          dark ? "text-white/70" : "text-muted"
        }`}
      >
        {round.summary}
      </p>

      <dl className="mt-auto pt-8">
        {round.specs.map((spec) => (
          <div
            key={spec.label}
            className={`flex items-baseline justify-between gap-6 border-t py-3 ${
              dark ? "border-coal-line" : "border-line"
            }`}
          >
            <dt
              className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${
                dark ? "text-white/45" : "text-faint"
              }`}
            >
              {spec.label}
            </dt>
            <dd
              className={`text-right text-sm leading-snug font-medium ${
                dark ? "text-white/85" : "text-ink-soft"
              }`}
            >
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Format() {
  return (
    <section id="format" className={`${container} scroll-mt-24 py-16 sm:py-24`}>
      <SectionHeading
        index="01"
        eyebrow="The format"
        title="Two rounds. One robot."
        intro="No robot needed to enter. Earn your place with the quiz first — then build for real."
      />

      <div className="relative mt-12 grid gap-5 lg:grid-cols-2 lg:gap-14">
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-paper text-muted">
            <ArrowRight className="h-4 w-4" />
          </span>
        </span>
        <Reveal className="h-full">
          <RoundCard round={rounds[0]} />
        </Reveal>
        <Reveal delay={110} className="h-full">
          <RoundCard round={rounds[1]} />
        </Reveal>
      </div>
    </section>
  );
}
