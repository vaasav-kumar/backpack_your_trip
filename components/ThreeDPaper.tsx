"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/* Pricing 3D paper scene (ThreeUI ThreeDPaper, customized).
   Source: /three-d-paper/3d-pricing-site.html */

export type ThreeDPaperProps = {
  className?: string;
  style?: CSSProperties;
};

const SOURCE = "/three-d-paper/3d-pricing-site.html?v=2";
const TITLE = "3D Pricing";

export function ThreeDPaper({ className = "", style }: ThreeDPaperProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [documentVisible, setDocumentVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  const [hostVisible, setHostVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHostVisible(entry?.isIntersecting ?? true);
      },
      { rootMargin: "80px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const update = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const mounted = hostVisible && documentVisible;

  useEffect(() => {
    setReady(false);
  }, [mounted]);

  return (
    <div
      ref={hostRef}
      className={`threeui-background three-d-paper${className ? ` ${className}` : ""}`}
      role="group"
      aria-label="Interactive translucent 3D pricing sheet"
      data-state={!mounted ? "paused" : ready ? "ready" : "loading"}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "transparent",
        pointerEvents: "auto",
        touchAction: "pan-y",
        ...style,
      }}
    >
      {mounted ? (
        <iframe
          title={TITLE}
          src={SOURCE}
          sandbox="allow-scripts allow-same-origin"
          loading="eager"
          onLoad={() => setReady(true)}
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
            width: "100%",
            height: "100%",
            border: 0,
            background: "transparent",
            opacity: ready ? 1 : 0,
            pointerEvents: ready ? "auto" : "none",
            touchAction: "pan-y",
            transition: "opacity 240ms ease-out",
          }}
        />
      ) : null}
    </div>
  );
}
