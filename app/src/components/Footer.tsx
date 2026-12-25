import { navLinks, site } from "@/content";
import { container } from "@/components/styles";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div
        className={`${container} flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between`}
      >
        <div>
          <p className="font-display text-base font-extrabold tracking-tight">
            {site.name}
          </p>
          <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.04em] text-faint uppercase">
            {site.host} · {site.fest}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link py-0.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-faint">
          © {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
