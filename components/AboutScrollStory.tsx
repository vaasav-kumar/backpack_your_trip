"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

type Stage = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  tone: "dream" | "choice" | "pack" | "travel" | "order";
  image: string;
  imageAlt: string;
  /** text on left + image on right when false */
  mediaLeft: boolean;
  /** rocket flies left→right when true */
  flyRight: boolean;
  cta?: boolean;
};

const STAGES: Stage[] = [
  {
    id: "dream",
    eyebrow: "Start",
    title: "You dream of the trip",
    body: "A place sticks in your mind — a coast, a trail, a quiet city street. The adventure begins as a feeling.",
    tone: "dream",
    image:
      "https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Namsan Tower overlooking Seoul",
    mediaLeft: false,
    flyRight: true,
  },
  {
    id: "choice",
    eyebrow: "Choice",
    title: "We map the paths",
    body: "Routes fork. We research the options, trade-offs and timing — then shape choices around how you like to travel.",
    tone: "choice",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Ulun Danu Beratan temple reflected on the lake in Bali",
    mediaLeft: true,
    flyRight: false,
  },
  {
    id: "pack",
    eyebrow: "Plan",
    title: "We pack the plan",
    body: "Days, stays, transfers and tips fold into one clear itinerary — ready for you to book with confidence.",
    tone: "pack",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic Japanese temple and cherry blossoms",
    mediaLeft: false,
    flyRight: true,
  },
  {
    id: "travel",
    eyebrow: "Travel",
    title: "You take the road",
    body: "You book and travel on your terms. The plan stays with you — flexible, personal, and yours to enjoy.",
    tone: "travel",
    image:
      "https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Outdoor ice skating rink under open sky",
    mediaLeft: true,
    flyRight: false,
  },
  {
    id: "order",
    eyebrow: "Next",
    title: "Ready when you are",
    body: "Tell us the dream. We’ll turn it into a trip you can actually take.",
    tone: "order",
    image:
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Turquoise water and tropical shoreline in Phu Quoc, Vietnam",
    mediaLeft: false,
    flyRight: true,
    cta: true,
  },
];

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Map global scroll progress → rocket pose with alternating flight. */
function rocketPose(progress: number, compact: boolean) {
  const n = STAGES.length;
  const scaled = progress * n;
  const i = Math.min(n - 1, Math.floor(scaled >= n ? n - 1 : scaled));
  const localT = scaled >= n ? 1 : clamp(scaled - i);
  const stage = STAGES[i];
  const x = stage.flyRight ? lerp(8, 92, localT) : lerp(92, 8, localT);
  // Mobile: fly along the bottom band above Play/progress. Desktop: mid scene.
  const yBase = compact ? 82 : 52;
  const yArc = compact ? 4 : 10;
  const y = yBase + Math.sin(localT * Math.PI) * -yArc;
  const tilt = stage.flyRight
    ? lerp(-8, 8, localT)
    : lerp(8, -8, localT);
  return {
    i,
    localT,
    x,
    y,
    tilt,
    facing: stage.flyRight ? 1 : -1,
  };
}

function BackpackRocket({ facing }: { facing: number }) {
  return (
    <svg
      className="about-story-rocket-svg"
      viewBox="0 0 160 170"
      aria-hidden="true"
      focusable="false"
      style={{ transform: `scaleX(${facing})` }}
    >
      <g className="rocket-flame">
        <ellipse cx="80" cy="158" rx="10" ry="14" fill="#f89008" opacity="0.9" />
        <ellipse cx="80" cy="162" rx="5" ry="10" fill="#f7f4ec" opacity="0.95" />
      </g>
      <path
        d="M80 78c22 10 28 34 26 58H54c-2-24 4-48 26-58z"
        fill="#f7f4ec"
        stroke="#173d32"
        strokeWidth="3.5"
      />
      <path
        d="M54 128l-16 18h18M106 128l16 18h-18"
        fill="#f89008"
        stroke="#173d32"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle
        cx="80"
        cy="118"
        r="10"
        fill="#87977b"
        stroke="#173d32"
        strokeWidth="3"
      />
      <g transform="translate(28,8)">
        <path
          d="M38 34c0-11 9-20 20-20s20 9 20 20"
          fill="none"
          stroke="#173d32"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect
          x="24"
          y="34"
          width="68"
          height="72"
          rx="20"
          fill="#f89008"
          stroke="#173d32"
          strokeWidth="3.5"
        />
        <rect
          x="36"
          y="44"
          width="44"
          height="30"
          rx="11"
          fill="#f7f4ec"
          stroke="#173d32"
          strokeWidth="3"
        />
        <circle cx="46" cy="68" r="3" fill="#173d32" />
        <circle cx="70" cy="68" r="3" fill="#173d32" />
        <path
          d="M48 78c4 4 14 4 18 0"
          fill="none"
          stroke="#173d32"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect
          x="46"
          y="28"
          width="20"
          height="12"
          rx="4"
          fill="#004020"
          stroke="#173d32"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

function StageMedia({ stage }: { stage: Stage }) {
  return (
    <figure className="about-story-media">
      <img
        src={stage.image}
        alt={stage.imageAlt}
        width={1400}
        height={1600}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function StageCopy({ stage }: { stage: Stage }) {
  return (
    <div className="about-story-copy">
      <p className="eyebrow">{stage.eyebrow}</p>
      <h3>{stage.title}</h3>
      <p>{stage.body}</p>
      {stage.cta ? (
        <a className="btn btn-primary" href="/contact">
          Plan My Trip
        </a>
      ) : null}
    </div>
  );
}

export function AboutScrollStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const playRaf = useRef<number | null>(null);

  useEffect(() => {
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactMq = window.matchMedia("(max-width: 860px)");
    const applyReduce = () => setReduced(reduceMq.matches);
    const applyCompact = () => setCompact(compactMq.matches);
    applyReduce();
    applyCompact();
    reduceMq.addEventListener("change", applyReduce);
    compactMq.addEventListener("change", applyCompact);
    return () => {
      reduceMq.removeEventListener("change", applyReduce);
      compactMq.removeEventListener("change", applyCompact);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;

    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(clamp(-rect.top / total));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const stopPlay = useCallback(() => {
    setPlaying(false);
    if (playRaf.current != null) {
      cancelAnimationFrame(playRaf.current);
      playRaf.current = null;
    }
  }, []);

  const startPlay = useCallback(() => {
    const el = trackRef.current;
    if (!el || reduced) return;
    stopPlay();
    setPlaying(true);

    const startY = window.scrollY;
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const endY = absoluteTop + el.offsetHeight - window.innerHeight;
    const distance = Math.max(0, endY - startY);
    const duration = 28000;
    const t0 = performance.now();

    const tick = (now: number) => {
      const t = clamp((now - t0) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo(0, startY + distance * eased);
      if (t < 1) {
        playRaf.current = requestAnimationFrame(tick);
      } else {
        stopPlay();
      }
    };

    playRaf.current = requestAnimationFrame(tick);
  }, [reduced, stopPlay]);

  useEffect(() => () => stopPlay(), [stopPlay]);

  const pose = rocketPose(progress, compact);
  const activeIndex = pose.i;
  const active = STAGES[activeIndex];

  const rocketStyle = {
    "--bx": `${pose.x}%`,
    "--by": `${pose.y}%`,
    "--br": `${pose.tilt}deg`,
  } as CSSProperties;

  if (reduced) {
    return (
      <section
        className="about-story about-story--static"
        aria-labelledby="about-story-title"
      >
        <div className="container">
          <header className="section-head center reveal">
            <p className="eyebrow">Our story in motion</p>
            <h2 id="about-story-title">From dream to packed plan</h2>
            <p className="section-lead">
              One backpack travels through how we work — so your trip stays
              personal, clear and yours to take.
            </p>
          </header>
          <ol className="about-story-static-list">
            {STAGES.map((stage) => (
              <li
                key={stage.id}
                className={`about-story-static-card tone-${stage.tone} reveal ${
                  stage.mediaLeft ? "is-media-left" : ""
                }`}
              >
                <StageMedia stage={stage} />
                <div>
                  <p className="eyebrow">{stage.eyebrow}</p>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                  {stage.cta ? (
                    <a className="btn btn-primary" href="/contact">
                      Plan My Trip
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      className="about-story"
      aria-labelledby="about-story-title"
      ref={trackRef}
    >
      <div
        className="about-story-sticky"
        data-tone={active?.tone}
        data-dir={active?.flyRight ? "ltr" : "rtl"}
      >
        <div className="about-story-sr">
          <h2 id="about-story-title">From dream to packed plan</h2>
          <p>
            Scroll to follow a backpack on a rocket through how BackpackYourTrip
            turns a travel dream into a clear plan.
          </p>
        </div>

        <div className="about-story-stage-stack" aria-hidden="true">
          {STAGES.map((stage, i) => (
            <div
              key={stage.id}
              className={`about-story-panel tone-${stage.tone} ${
                stage.mediaLeft ? "is-media-left" : ""
              }`}
              data-active={i === activeIndex ? "true" : "false"}
              data-place={stage.id}
            >
              <StageCopy stage={stage} />
              <StageMedia stage={stage} />
            </div>
          ))}
        </div>

        <div className="about-story-rocket" style={rocketStyle}>
          <BackpackRocket facing={pose.facing} />
        </div>

        <div className="about-story-progress" aria-hidden="true">
          {STAGES.map((stage, i) => (
            <span
              key={stage.id}
              className={i <= activeIndex ? "is-on" : undefined}
            />
          ))}
        </div>

        {!playing ? (
          <button
            type="button"
            className="about-story-play"
            onClick={startPlay}
            aria-label="Play scroll story"
          >
            <span aria-hidden="true">▶</span> Play
          </button>
        ) : (
          <button
            type="button"
            className="about-story-play is-playing"
            onClick={stopPlay}
            aria-label="Stop auto scroll"
          >
            Stop
          </button>
        )}
      </div>
    </section>
  );
}
