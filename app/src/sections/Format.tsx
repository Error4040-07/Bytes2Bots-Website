import { categories, rounds } from "@/content";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { container } from "@/components/styles";

type Round = (typeof rounds)[number];

function RoundCard({ round }: { round: Round }) {
  const dark = round.dark;
  return (
    <article
      className={`card-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 sm:p-8 ${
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

      {[
        "top-3 left-3 border-t-2 border-l-2",
        "top-3 right-3 border-t-2 border-r-2",
        "bottom-3 left-3 border-b-2 border-l-2",
        "bottom-3 right-3 border-b-2 border-r-2",
      ].map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute h-4 w-4 transition-colors duration-200 group-hover:border-accent ${position} ${
            dark ? "border-white/25" : "border-ink/20"
          }`}
        />
      ))}

      <p
        className={`font-mono text-[11px] font-medium tracking-[0.08em] uppercase ${
          dark ? "text-white/60" : "text-muted"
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
              className={`font-mono text-[11px] font-medium tracking-[0.04em] uppercase ${
                dark ? "text-white/60" : "text-faint"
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

      <Reveal delay={60}>
        <p className="mt-14 flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
          <span className="text-accent">Round 02</span>
          <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
          Categories
        </p>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {categories.map((category, i) => (
          <Reveal key={category.name} delay={i * 70}>
            <article className="card-lift h-full rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">
                Cat. {category.index}
              </p>
              <h3 className="mt-2.5 text-xl font-bold tracking-tight">
                {category.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {category.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={60}>
        <p className="mt-5 font-mono text-[11px] font-medium tracking-[0.04em] text-faint uppercase">
          Category briefs, constraints and scoring — [TBD]
        </p>
      </Reveal>
    </section>
  );
}
