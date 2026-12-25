"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks, routes, site } from "@/content";
import { container } from "@/components/styles";
import { ArrowUpRight, LogoMark, MenuIcon, XIcon } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="font-display sticky top-0 z-50">
      <div className={`${container} relative`}>
          <div
            className={`nav-bar ${scrolled ? "is-scrolled" : ""}`}
          >
            <div className="flex h-16 items-center justify-between gap-4">
              <a
                href="#top"
                className="flex items-center gap-2.5 rounded-full text-ink"
                aria-label={`${site.name} — back to top`}
              >
                <LogoMark />
                <span className="text-[17px] font-extrabold tracking-tight">
                  {site.name}
                </span>
              </a>

              <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="nav-link py-2 text-sm font-bold text-ink-soft transition-colors duration-150 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  href={routes.login}
                  prefetch={false}
                  className="btn hidden min-h-11 items-center rounded-full px-4 text-sm font-bold text-ink hover:bg-ink/5 sm:inline-flex"
                >
                  Log in
                </Link>
                <Link
                  href={routes.register}
                  prefetch={false}
                  className="btn btn-gradient btn-lift inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-bold text-on-accent"
                >
                  Register
                  <ArrowUpRight className="btn-arrow btn-arrow-diagonal h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  className="btn inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 md:hidden"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  {menuOpen ? <XIcon /> : <MenuIcon />}
                </button>
              </div>
            </div>
          </div>

          <div
            id="mobile-menu"
            data-closed={menuOpen ? undefined : ""}
            style={{ top: scrolled ? "calc(100% + 14px)" : "100%" }}
            className="menu-panel absolute inset-x-0 top-full mt-2 rounded-2xl border border-line bg-surface p-2 shadow-[0_16px_40px_-16px_rgba(23,26,29,0.25)] md:hidden"
            aria-hidden={!menuOpen}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="rounded-xl px-4 py-3 text-[15px] font-bold text-ink transition-colors duration-150 hover:bg-paper"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href={routes.login}
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="mt-1 rounded-xl border-t border-line px-4 py-3 text-[15px] font-bold text-ink transition-colors duration-150 hover:bg-paper"
              >
                Log in
              </Link>
            </nav>
          </div>
      </div>
    </header>
  );
}
