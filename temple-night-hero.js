/* Mounts ThreeUI <TempleNightScene variant="temple-night" /> in the hero.
   This is a framework-free port of the TempleNightWorld wrapper from
   src/shaders/temple-night/TempleNightScene.tsx. The renderer itself
   (vendor/temple-night/templeNightRenderer.js) is the unmodified registered
   source, resolved against three r149 through the import map in index.html. */
import { createTempleNightRenderer } from "./vendor/temple-night/templeNightRenderer.js";

const host = document.querySelector("[data-temple-night]");

if (host) {
  const canvas = document.createElement("canvas");
  canvas.className = "temple-night-canvas";
  canvas.setAttribute("aria-label", "Interactive Kage mountain temple world after dark");
  host.appendChild(canvas);
  host.dataset.state = "loading";

  const unavailable = (error) => {
    console.warn("Temple Night scene unavailable, keeping the hero photograph.", error);
    host.dataset.state = "unavailable";
    host.remove();
  };

  let renderer;
  try {
    renderer = createTempleNightRenderer(canvas);
  } catch (error) {
    unavailable(error);
  }
  if (!renderer && host.isConnected) unavailable();

  if (renderer) {
    let frame = 0;
    let visible = true;
    let rendered = false;

    const schedule = () => {
      if (visible && !document.hidden && !frame) {
        frame = requestAnimationFrame(render);
      }
    };
    const render = (time) => {
      frame = 0;
      renderer.render(time);
      if (!rendered) {
        rendered = true;
        host.dataset.state = "ready";
        canvas.classList.add("is-ready");
      }
      if (!renderer.reducedMotion) schedule();
    };
    const resize = () => {
      renderer.resize();
      schedule();
    };
    const setPointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1;
      const y = 1 - ((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 2;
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

    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    }).observe(host);

    /* The hero copy sits above the canvas, so pointer input is read from the
       whole hero section and mapped into canvas space. */
    const pointerSurface = host.closest(".hero") || canvas;
    pointerSurface.addEventListener("pointermove", setPointer, { passive: true });
    pointerSurface.addEventListener("pointerenter", setPointer, { passive: true });
    pointerSurface.addEventListener("pointerleave", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.addEventListener("visibilitychange", onVisibility);

    window.addEventListener(
      "pagehide",
      () => {
        if (frame) cancelAnimationFrame(frame);
        renderer.dispose();
      },
      { once: true },
    );

    resize();
  }
}
