import Link from "next/link";
import {
  contacts,
  navLinks,
  photos,
  routes,
  rules,
  site,
} from "@/content";

const primaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 font-medium text-on-accent hover:opacity-90";
const secondaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-line px-5 font-medium hover:bg-surface";
const container = "mx-auto w-full max-w-5xl px-5 sm:px-8";
const section = `${container} scroll-mt-20 border-t border-line py-16 sm:py-20`;
const heading = "text-2xl font-semibold tracking-tight sm:text-3xl";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-background">
        <div className={`${container} flex h-16 items-center justify-between gap-4`}>
          <a href="#top" className="font-semibold">
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="py-2 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
          <Link href={routes.login} prefetch={false} className={secondaryButton}>
            Log in
          </Link>
        </div>
      </header>

      <main id="top" className="flex-1 scroll-mt-20">
        <section className={`${container} py-20 sm:py-28`}>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={routes.register} prefetch={false} className={primaryButton}>
              Register your team
            </Link>
            <Link href={routes.login} prefetch={false} className={secondaryButton}>
              Log in
            </Link>
          </div>
        </section>

        <section id="about" className={section}>
          <h2 className={heading}>About</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">{site.description}</p>
        </section>

        <section id="photos" className={section}>
          <h2 className={heading}>Photos</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <li
                key={photo}
                className="flex aspect-3/2 items-center justify-center rounded-md bg-surface text-muted"
              >
                {photo}
              </li>
            ))}
          </ul>
        </section>

        <section id="rules" className={section}>
          <h2 className={heading}>Rules</h2>
          <ol className="mt-6 max-w-2xl list-decimal space-y-3 pl-6 text-lg text-muted">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </section>

        <section id="contact" className={section}>
          <h2 className={heading}>Contact us</h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            {contacts.map((contact) => (
              <div key={contact.label}>
                <dt className="font-medium">{contact.label}</dt>
                <dd className="mt-1 text-muted">{contact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="border-t border-line">
        <p className={`${container} py-8 text-sm text-muted`}>{site.name}</p>
      </footer>
    </>
  );
}
