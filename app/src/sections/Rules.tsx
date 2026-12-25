import { rules } from "@/content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { container } from "@/components/styles";

export function Rules() {
  return (
    <section
      id="rules"
      className={`${container} scroll-mt-24 border-t border-line py-16 sm:py-24`}
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            index="02"
            eyebrow="Rules"
            title="The fine print."
            intro="Everything that decides who advances — and what gets a team disqualified."
          />
        </div>
        <Reveal delay={80} className="lg:col-span-8">
          <ol className="space-y-1">
            {rules.map((rule, i) => (
              <li
                key={rule.title}
                className="rule-row group flex gap-4 rounded-2xl px-4 py-5 sm:gap-6 sm:px-5"
              >
                <span className="w-8 shrink-0 pt-0.5 font-display text-sm font-bold text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[17px] leading-snug font-bold tracking-tight text-ink">
                    {rule.title}
                  </span>
                  <span className="mt-1 block max-w-xl leading-relaxed text-muted">
                    {rule.value}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
