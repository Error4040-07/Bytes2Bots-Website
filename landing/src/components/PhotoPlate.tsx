import { ImageIcon } from "@/components/Icons";

const corners = [
  "top-4 left-4 border-t-2 border-l-2",
  "top-4 right-4 border-t-2 border-r-2",
  "bottom-4 left-4 border-b-2 border-l-2",
  "bottom-4 right-4 border-b-2 border-r-2",
];

/**
 * Framed plate for a real event photo. Graph-paper ground, crop marks in the
 * corners and a spec-style caption — swap the placeholder contents for an
 * <img> when photography exists.
 */
export function PhotoPlate() {
  return (
    <figure className="group overflow-hidden rounded-[28px] border border-line-strong bg-surface text-left shadow-[0_32px_70px_-36px_rgba(23,26,29,0.35)] transition-colors duration-200 hover:border-ink/35">
      <div
        className="relative flex aspect-[4/3] items-center justify-center sm:aspect-[16/8]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23,26,29,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,26,29,0.055) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        {corners.map((position) => (
          <span
            key={position}
            aria-hidden="true"
            className={`absolute h-5 w-5 border-ink/35 transition-colors duration-200 group-hover:border-accent ${position}`}
          />
        ))}

        <span className="absolute top-5 left-1/2 -translate-x-1/2 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-faint uppercase sm:left-6 sm:translate-x-0">
          Fig. 01 — Previous edition
        </span>

        <span className="flex flex-col items-center gap-3 px-6 text-center">
          <span className="plate-icon">
            <ImageIcon className="h-8 w-8 text-faint" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-ink-soft">
            Event photo goes here
          </span>
          <span className="max-w-xs text-sm leading-relaxed text-pretty text-muted">
            Drop in the best frame from the workshop floor — real photography,
            not a render.
          </span>
        </span>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-4">
        <span className="text-sm text-muted">
          Round 02 in action — teams building to the brief.
        </span>
        <span className="text-[11px] font-semibold tracking-[0.14em] text-faint uppercase">
          1600 × 900 recommended
        </span>
      </figcaption>
    </figure>
  );
}
