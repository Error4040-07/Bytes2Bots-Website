import Link from "next/link";
import type { CSSProperties } from "react";
import { heroMeta, routes, site } from "@/content";
import { DotGrid } from "@/components/DotGrid";
import { HeroBoards } from "@/components/HeroBoards";
import { PhotoPlate } from "@/components/PhotoPlate";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { accentBtn, container, ghostBtn } from "@/components/styles";

export function Hero() {
  return (
    <section
      className={`${container} relative pt-20 pb-20 text-center sm:pt-32 sm:pb-24`}
    >
      <DotGrid />
      <div className="relative">
        <div className="relative">
          <HeroBoards />
          <h1 className="relative text-[54px] leading-[0.95] font-extrabold tracking-[-0.02em] sm:text-7xl lg:text-[92px]">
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
                Then{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(0deg, rgb(21, 128, 61) 0%, rgb(22, 163, 74) 100%)",
                  }}
                >
                  build
                </span>{" "}
                it.
              </span>
            </span>
          </h1>

          <p
            className="rise relative mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-balance text-muted sm:text-xl"
            style={{ "--rise-delay": "380ms" } as CSSProperties}
          >
            {site.description}
          </p>

          <div
            className="rise relative mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ "--rise-delay": "500ms" } as CSSProperties}
          >
            <Link href={routes.register} prefetch={false} className={accentBtn}>
              Register your team
              <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
            <Link href={routes.login} prefetch={false} className={ghostBtn}>
              Log in
            </Link>
          </div>
        </div>

        <div
          className="rise mx-auto mt-20 max-w-5xl sm:mt-24"
          style={{ "--rise-delay": "620ms" } as CSSProperties}
        >
          <PhotoPlate />
        </div>

        <Reveal delay={120}>
          <div
            role="img"
            className="marquee mt-20 overflow-hidden border-y border-line py-5"
            aria-label="Format: 2 rounds. Round 01, The Quiz. Round 02, Build and Run. Hosted by IEEE RAS, LNMIIT. Team size to be determined."
          >
            <div className="marquee-track flex w-max items-center">
              {[...heroMeta, ...heroMeta].map((item, i) => (
                <span
                  key={`${item.label}-${i}`}
                  aria-hidden={i >= heroMeta.length}
                  className="flex items-center gap-3 px-6 whitespace-nowrap"
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-faint uppercase">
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
      </div>
    </section>
  );
}
