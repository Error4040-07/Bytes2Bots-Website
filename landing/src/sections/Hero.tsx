import Link from "next/link";
import type { CSSProperties } from "react";
import { heroMeta, routes, site } from "@/content";
import { PhotoPlate } from "@/components/PhotoPlate";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { accentBtn, container, ghostBtn } from "@/components/styles";

/** "build it" with a pencil underline drawn underneath it on load. */
function BuildIt() {
  return (
    <span className="relative inline-block px-[0.04em]">
      build it
      <svg
        viewBox="0 0 220 24"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: "-1%",
          bottom: "-0.14em",
          width: "102%",
          height: "0.2em",
          overflow: "visible",
        }}
      >
        <path
          d="M4 13 C60 7 150 6 216 11"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          className="scribble-path"
          style={{ "--scribble-delay": "1050ms" } as CSSProperties}
        />
        <path
          d="M14 19 C70 14 140 13 196 17"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="3.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.45}
          pathLength={100}
          className="scribble-path"
          style={{ "--scribble-delay": "1500ms" } as CSSProperties}
        />
      </svg>
    </span>
  );
}

export function Hero() {
  return (
    <section className={`${container} pt-16 pb-16 text-center sm:pt-24 sm:pb-20`}>
      <p
        className="rise flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase"
        style={{ "--rise-delay": "0ms" } as CSSProperties}
      >
        <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
        {site.eyebrow} · {site.edition}
        <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
      </p>

      <h1 className="mt-7 text-[54px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-7xl lg:text-[92px]">
        <span className="line-mask">
          <span
            className="line-inner"
            style={{ "--line-delay": "80ms" } as CSSProperties}
          >
            Think it.
          </span>
        </span>
        <span className="line-mask">
          <span
            className="line-inner"
            style={{ "--line-delay": "190ms" } as CSSProperties}
          >
            Then <BuildIt />.
          </span>
        </span>
      </h1>

      <p
        className="rise mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-balance text-muted sm:text-xl"
        style={{ "--rise-delay": "380ms" } as CSSProperties}
      >
        {site.description}
      </p>

      <div
        className="rise mt-9 flex flex-wrap items-center justify-center gap-3"
        style={{ "--rise-delay": "500ms" } as CSSProperties}
      >
        <Link href={routes.register} prefetch={false} className={accentBtn}>
          Register your team
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href={routes.login} prefetch={false} className={ghostBtn}>
          Log in
        </Link>
      </div>

      <div
        className="rise mx-auto mt-14 max-w-5xl"
        style={{ "--rise-delay": "620ms" } as CSSProperties}
      >
        <PhotoPlate />
      </div>

      <Reveal delay={120}>
        <div
          role="img"
          className="marquee mt-16 overflow-hidden border-y border-line py-5"
          aria-label="Format: 2 rounds. Round 01, The Quiz. Round 02, Build and Run. Team size to be determined."
        >
          <div className="marquee-track flex w-max items-center">
            {[...heroMeta, ...heroMeta].map((item, i) => (
              <span
                key={`${item.label}-${i}`}
                aria-hidden={i >= heroMeta.length}
                className="flex items-center gap-3 px-6 whitespace-nowrap"
              >
                <span className="text-[11px] font-semibold tracking-[0.14em] text-faint uppercase">
                  {item.label}
                </span>
                <span className="text-[17px] font-semibold tracking-tight text-ink">
                  {item.value}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
