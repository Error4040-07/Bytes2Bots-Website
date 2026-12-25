"use client";

import { useEffect, useRef } from "react";

const SPACING = 28;
const RADIUS = 132;

/**
 * Dot grid that reacts to the cursor: dots near the pointer grow and turn
 * green with a smooth falloff. The render loop runs only while the hero is
 * on screen and the grid hasn't settled. Reduced-motion users get a static
 * grid drawn once.
 */
export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const surface = canvas.parentElement ?? window;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cols = 0;
    let rows = 0;
    let influence = new Float32Array(0);
    let raf = 0;
    let running = false;
    let visible = true;
    const mouse = { x: -9999, y: -9999, inside: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(rect.width / SPACING) + 1;
      rows = Math.ceil(rect.height / SPACING) + 1;
      if (influence.length !== cols * rows) {
        influence = new Float32Array(cols * rows);
      }
      if (reduced) drawStatic();
      else kick();
    };

    const drawStatic = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "rgba(23, 26, 29, 0.16)";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          ctx.beginPath();
          ctx.arc(i * SPACING, j * SPACING, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      let settling = false;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const idx = j * cols + i;
          const x = i * SPACING;
          const y = j * SPACING;
          let target = 0;
          if (mouse.inside) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < RADIUS) {
              const t = 1 - d / RADIUS;
              target = t * t;
            }
          }
          const delta = target - influence[idx];
          influence[idx] += delta * 0.16;
          if (Math.abs(delta) > 0.0008) settling = true;
          const inf = influence[idx];

          ctx.fillStyle =
            inf > 0.02
              ? `rgba(22, 163, 74, ${(0.16 + inf * 0.6).toFixed(3)})`
              : "rgba(23, 26, 29, 0.16)";
          ctx.beginPath();
          ctx.arc(x, y, 1.1 + inf * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (settling) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running && visible && !reduced) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.inside = true;
      kick();
    };

    const onLeave = () => {
      mouse.inside = false;
      kick();
    };

    resize();
    window.addEventListener("resize", resize);

    let observer: IntersectionObserver | null = null;
    if (!reduced) {
      surface.addEventListener("pointermove", onMove as EventListener, {
        passive: true,
      });
      surface.addEventListener("pointerleave", onLeave as EventListener);

      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) {
            kick();
          } else {
            cancelAnimationFrame(raf);
            running = false;
          }
        },
        { threshold: 0 },
      );
      observer.observe(canvas);
    }

    return () => {
      window.removeEventListener("resize", resize);
      surface.removeEventListener("pointermove", onMove as EventListener);
      surface.removeEventListener("pointerleave", onLeave as EventListener);
      observer?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="dotgrid-mask pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
