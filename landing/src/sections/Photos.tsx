import { photos } from "@/content";
import { ImageIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { container } from "@/components/styles";

export function Photos() {
  return (
    <section id="photos" className={`${container} scroll-mt-24 border-t border-line py-16 sm:py-24`}>
      <SectionHeading
        index="03"
        eyebrow="Photos"
        title="From the workshop floor."
        intro="Frames from previous editions go here — drop in the real photos when they're ready."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {photos.map((photo, i) => (
          <Reveal key={photo.label} delay={i * 60}>
            <div className="card-lift group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
              <span
                aria-hidden="true"
                className="absolute inset-3 rounded-xl border border-dashed border-line-strong transition-colors duration-200 group-hover:border-faint"
              />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-faint">
                <span className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                  <ImageIcon />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.04em] uppercase">
                  {photo.label} — {photo.note}
                </span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
