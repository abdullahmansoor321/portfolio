"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function Clock() {
  const ref = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Karachi",
    });
    const tick = () => {
      if (ref.current) ref.current.textContent = format.format(Date.now());
    };
    tick();
    const interval = setInterval(tick, 15000);
    return () => clearInterval(interval);
  }, []);
  return <time ref={ref}>PKT</time>;
}

export function Scene() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    const visibility = new IntersectionObserver(([entry]) =>
      el.classList.toggle("offscreen", !entry.isIntersecting),
    );
    visibility.observe(el);
    const container = el.parentElement!;
    function shift(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty(
        "--pan",
        (e.clientX / window.innerWidth - 0.5) * 14 + "px",
      );
    }
    function home() {
      el.style.removeProperty("--pan");
    }
    container.addEventListener("pointermove", shift, { passive: true });
    container.addEventListener("pointerleave", home);
    return () => {
      visibility.disconnect();
      container.removeEventListener("pointermove", shift);
      container.removeEventListener("pointerleave", home);
    };
  }, []);
  return (
    <div className={"scene" + (paused ? " paused" : "")} ref={ref}>
      <div className="painting">
        <picture>
          <source media="(max-width: 740px)" srcSet="/karachi-1080.webp" />
          {/* Responsive art directed cover, already encoded at two sizes. */}
          <img
            alt="Illustration of Abdullah coding at his desk above the Karachi skyline at dusk"
            src="/karachi-1774.webp"
            fetchPriority="high"
            width="1774"
            height="887"
          />
        </picture>
        <svg aria-hidden="true" viewBox="0 0 1774 887" className="city">
          <defs>
            <linearGradient id="trail" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#ffdbb4" />
              <stop offset="1" stopColor="#ffdbb4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M1100 173l140 -45"
            stroke="url(#trail)"
            strokeWidth="2"
            className="shoot"
          />
          {[
            [1168, 471],
            [1315, 435],
            [1113, 396],
            [1242, 490],
            [1348, 458],
            [1275, 405],
            [1069, 368],
            [1184, 382],
            [1196, 421],
            [1311, 357],
          ].map(([x, y], i) => (
            <circle
              className="spark"
              key={x}
              cx={x}
              cy={y}
              r={(i % 3) + 2}
              fill="#ffeac0"
              style={{ animationDelay: -i * 1.27 + "s" }}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d="M963 673q-19-20 0-43t-8-55"
              className="steam"
              fill="none"
              stroke="#ffe8ce"
              strokeLinecap="round"
              strokeWidth="5"
              style={{ animationDelay: -i * 1.7 + "s" }}
            />
          ))}
        </svg>
      </div>
      <button
        aria-label={paused ? "Play ambient motion" : "Pause ambient motion"}
        className="motion icon"
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
