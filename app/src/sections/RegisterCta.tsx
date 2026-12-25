import Link from "next/link";
import { routes, site, steps } from "@/content";
import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { accentBtn, container, ghostBtnDark } from "@/components/styles";

export function RegisterCta() {
  return (
    <section
      className={`${container} pb-16 sm:pb-24`}
      aria-labelledby="register-heading"
    >
      <Reveal>
        <div
          className="overflow-hidden rounded-3xl border border-coal-line bg-coal px-6 py-12 text-paper sm:px-10 sm:py-16"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(34, 197, 94, 0.18), transparent 58%)",
          }}
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-white/60 uppercase">
            Registration
          </p>
          <h2
            id="register-heading"
            className="mt-4 max-w-2xl text-3xl leading-[1.12] font-extrabold tracking-tight text-balance sm:text-4xl"
          >
            Form a team. Take the quiz. Build the robot.
          </h2>

          <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {steps.map((step) => (
              <li key={step.index} className="border-t border-coal-line pt-5">
                <p className="font-display text-sm font-bold text-accent-bright tabular-nums">
                  {step.index}
                </p>
                <h3 className="mt-2.5 text-lg font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/60">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link href={routes.register} prefetch={false} className={accentBtn}>
              Register your team
              <ArrowUpRight className="btn-arrow btn-arrow-diagonal h-4 w-4" />
            </Link>
            <Link href={routes.login} prefetch={false} className={ghostBtnDark}>
              Log in
            </Link>
          </div>
          <p className="mt-7 font-mono text-[11px] font-medium tracking-[0.08em] text-white/40 uppercase">
            Hosted by {site.host} for {site.fest}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
