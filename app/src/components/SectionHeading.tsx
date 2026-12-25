import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
        <span className="text-accent">[{index}]</span>
        <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
