"use client";

import { useEffect, useRef, useState } from "react";

/* ThreeUI Temple Night scene behind the home hero (Three.js r149).
   Renderer: lib/temple-night/templeNightRenderer.js (registered source, unmodified).
   Wrapper logic ported from TempleNightWorld in the ThreeUI component source. */
export function TempleNightHero() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import("@/lib/temple-night/templeNightRenderer.js")
      .then(({ createTempleNightRenderer }) => {
        if (cancelled) return;
        let renderer;
        try {
          renderer = createTempleNightRenderer(canvas);
        } catch (error) {
          console.warn(
            "Temple Night scene unavailable, keeping the hero photograph.",
            error,
          );
          setState("unavailable");
          return;
        }
        cleanup = startLoop(host, canvas, renderer, () => setState("ready"));
      })
      .catch((error) => {
        console.warn(
          "Temple Night scene failed to load, keeping the hero photograph.",
          error,
        );
        setState("unavailable");
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="temple-night-scene" ref={hostRef} data-state={state}>
      <canvas
        ref={canvasRef}
        className={`temple-night-canvas${state === "ready" ? " is-ready" : ""}`}
        aria-label="Interactive Kage mountain temple world after dark"
      />
    </div>
  );
}

type Renderer = {
  render: (time: number) => void;
  resize: () => void;
  reducedMotion: boolean;
  setPointer: (x: number, y: number, inside?: boolean) => void;
  dispose: () => void;
};

function startLoop(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  renderer: Renderer,
  onReady: () => void,
) {
  let frame = 0;
  let visible = true;
  let rendered = false;

  const schedule = () => {
    if (visible && !document.hidden && !frame) {
      frame = requestAnimationFrame(render);
    }
  };
  const render = (time: number) => {
    frame = 0;
    renderer.render(time);
    if (!rendered) {
      rendered = true;
      onReady();
    }
    if (!renderer.reducedMotion) schedule();
  };
  const resize = () => {
    renderer.resize();
    schedule();
  };
  const setPointer = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    const x =
      ((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1;
    const y =
      1 - ((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 2;
    renderer.setPointer(x, y, true);
    schedule();
  };
  const clearPointer = () => {
    renderer.setPointer(0, 0, false);
    schedule();
  };
  const onVisibility = () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      schedule();
    }
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      schedule();
    }
  });
  intersectionObserver.observe(host);

  // The hero copy sits above the canvas, so pointer input is read from the whole hero.
  const pointerSurface = host.closest(".hero") ?? canvas;
  pointerSurface.addEventListener("pointermove", setPointer as EventListener, {
    passive: true,
  });
  pointerSurface.addEventListener("pointerenter", setPointer as EventListener, {
    passive: true,
  });
  pointerSurface.addEventListener("pointerleave", clearPointer);
  window.addEventListener("blur", clearPointer);
  document.addEventListener("visibilitychange", onVisibility);
  resize();

  return () => {
    if (frame) cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    pointerSurface.removeEventListener(
      "pointermove",
      setPointer as EventListener,
    );
    pointerSurface.removeEventListener(
      "pointerenter",
      setPointer as EventListener,
    );
    pointerSurface.removeEventListener("pointerleave", clearPointer);
    window.removeEventListener("blur", clearPointer);
    document.removeEventListener("visibilitychange", onVisibility);
    renderer.dispose();
  };
}
