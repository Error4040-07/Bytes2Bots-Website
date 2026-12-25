"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Board = {
  src: string;
  /** intrinsic image size, from the PNG dimensions */
  width: number;
  height: number;
  /** positioning and responsive size classes for the outer wrapper */
  className: string;
  /** rotation in degrees, applied to the middle layer (JS owns the outer transform) */
  rotate: number;
  /** how far this board drifts at full mouse deflection, in px — nearer boards move more */
  depth: number;
  enterDelay: string;
  floatDelay: string;
  sizes: string;
  /** Boards hidden below xl stay lazy so mobile never pays for them */
  loading: "eager" | "lazy";
};

const BOARDS: Board[] = [
  {
    src: "/pngs/uno.png",
    width: 2048,
    height: 2048,
    className:
      "top-1 left-0 w-24 opacity-45 sm:w-32 sm:opacity-70 lg:w-44 lg:opacity-80 xl:top-[1%] xl:left-[1%] xl:w-64 xl:opacity-100",
    rotate: -8,
    depth: 16,
    enterDelay: "0ms",
    floatDelay: "0s",
    sizes:
      "(max-width: 640px) 112px, (max-width: 1024px) 160px, (max-width: 1280px) 208px, 256px",
    loading: "eager",
  },
  {
    src: "/pngs/pi.png",
    width: 4000,
    height: 2660,
    className:
      "top-3 right-0 w-28 opacity-45 sm:w-36 sm:opacity-70 lg:w-48 lg:opacity-80 xl:-top-3 xl:right-[1%] xl:w-60 xl:opacity-100",
    rotate: 5,
    depth: 10,
    enterDelay: "60ms",
    floatDelay: "-2.5s",
    sizes:
      "(max-width: 640px) 128px, (max-width: 1024px) 176px, (max-width: 1280px) 224px, 256px",
    loading: "eager",
  },
  {
    // Pico artwork is landscape inside a square canvas (board spans ~75% x 31%);
    // anchored to the wrapper bottom so it sits beside the CTA row, not the paragraph.
    // Filename changed when the artwork was rotated — a new URL busts browser/CDN
    // caches that kept serving the old orientation from the previous pico.png URL.
    src: "/pngs/pico-landscape.png",
    width: 800,
    height: 800,
    className: "left-[1%] hidden w-52 xl:-bottom-2.5 xl:block",
    rotate: -6,
    depth: 26,
    enterDelay: "150ms",
    floatDelay: "-4s",
    sizes: "208px",
    loading: "lazy",
  },
  {
    src: "/pngs/nano.png",
    width: 500,
    height: 500,
    className: "bottom-2 right-[1%] hidden w-52 xl:block",
    rotate: 6,
    depth: 22,
    enterDelay: "210ms",
    floatDelay: "-1.2s",
    sizes: "208px",
    loading: "lazy",
  },
];

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

/**
 * Microcontroller boards scattered around the hero headline. Each board
 * enters (scale/rise/blur) only once its image has actually loaded, so
 * boards never pop in mid-load. They then drift toward the pointer on a
 * spring (stiffness 120, damping 17 — settles in ~0.45s with a hint of
 * overshoot) scaled by per-board depth, plus a slow idle float. Purely
 * decorative and click-through; reduced-motion users get a static scatter.
 * The loop only runs while the pointer is moving / settling, matching DotGrid.
 */
export function HeroBoards() {
  const layerRef = useRef<HTMLDivElement>(null);
  const boardRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());

  const markLoaded = (src: string) =>
    setLoaded((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));

  // Images cached by the browser may finish loading before hydration fires
  // onLoad; catch those already-complete images on mount.
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer
      .querySelectorAll<HTMLImageElement>("img[data-board]")
      .forEach((img) => {
        if (img.complete && img.naturalWidth > 0) {
          const src = img.dataset.board;
          if (src) markLoaded(src);
        }
      });
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const surface = layer.closest("section") ?? layer.parentElement;
    if (!surface) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    // Spring constants (per-second units): stiffness 120, damping 17 gives
    // damping ratio ~0.78 — near-critical with ~1% overshoot, so boards
    // glide and settle instead of trailing the pointer like fixed lerp.
    const STIFFNESS = 120;
    const DAMPING = 17;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;

    const apply = () => {
      boardRefs.current.forEach((el, i) => {
        if (!el) return;
        const depth = BOARDS[i]?.depth ?? 0;
        el.style.transform = `translate3d(${(current.x * depth).toFixed(2)}px, ${(current.y * depth).toFixed(2)}px, 0)`;
      });
    };

    const tick = (now: number) => {
      // Frame-rate independent integration, sub-stepped so low refresh
      // rates stay stable instead of changing how the spring feels.
      const frameMs = Math.min(50, last ? now - last : 16.7);
      last = now;
      const steps = Math.max(1, Math.ceil(frameMs / 8.33));
      const dt = frameMs / steps / 1000;
      for (let s = 0; s < steps; s++) {
        velocity.x +=
          (STIFFNESS * (target.x - current.x) - DAMPING * velocity.x) * dt;
        velocity.y +=
          (STIFFNESS * (target.y - current.y) - DAMPING * velocity.y) * dt;
        current.x += velocity.x * dt;
        current.y += velocity.y * dt;
      }
      apply();
      const settled =
        Math.abs(target.x - current.x) < 0.0008 &&
        Math.abs(target.y - current.y) < 0.0008 &&
        Math.abs(velocity.x) < 0.004 &&
        Math.abs(velocity.y) < 0.004;
      if (!settled) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        last = 0;
      }
    };

    const kick = () => {
      if (!running && visible) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const rect = surface.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      target.x = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1);
      target.y = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1);
      kick();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    surface.addEventListener("pointermove", onMove as EventListener, {
      passive: true,
    });
    surface.addEventListener("pointerleave", onLeave as EventListener);

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        // Pause the CSS idle float too while off screen — no wasted frames.
        layer.classList.toggle("boards-paused", !visible);
        if (visible) {
          kick();
        } else {
          cancelAnimationFrame(raf);
          running = false;
          last = 0;
        }
      },
      { threshold: 0 },
    );
    observer.observe(layer);

    return () => {
      surface.removeEventListener("pointermove", onMove as EventListener);
      surface.removeEventListener("pointerleave", onLeave as EventListener);
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      {BOARDS.map((board, i) => (
        <span
          key={board.src}
          ref={(el) => {
            boardRefs.current[i] = el;
          }}
          className={`absolute block will-change-transform ${board.className}`}
        >
          <span
            className="block drop-shadow-[0_16px_20px_rgba(23,26,29,0.18)]"
            style={{ transform: `rotate(${board.rotate}deg)` }}
          >
            <span
              className={`board-enter block ${loaded.has(board.src) ? "is-in" : ""}`}
              style={{ animationDelay: board.enterDelay }}
            >
              <span
                className="board-float block"
                style={{ animationDelay: board.floatDelay }}
              >
                <Image
                  src={board.src}
                  alt=""
                  width={board.width}
                  height={board.height}
                  sizes={board.sizes}
                  loading={board.loading}
                  draggable={false}
                  data-board={board.src}
                  onLoad={() => markLoaded(board.src)}
                  className="h-auto w-full"
                />
              </span>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
