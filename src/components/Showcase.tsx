"use client";
import { useState, useEffect, type CSSProperties } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
type Item = Pick<
  Project,
  "title" | "id" | "category" | "preview" | "color" | "summary" | "stack"
>;

export default function Showcase({ items }: { items: Item[] }) {
  const [index, set] = useState(0);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("project");
    const selected = items.findIndex((p) => p.id === id);
    if (selected >= 0) {
      const frame = requestAnimationFrame(() => set(selected));
      return () => cancelAnimationFrame(frame);
    }
  }, [items]);
  const p = items[index];
  const move = (offset: number) =>
    set((i) => (i + offset + items.length) % items.length);
  return (
    <div className="showcase" style={{ "--project": p.color } as CSSProperties}>
      <div className="catalog" aria-label="Select a project" role="group">
        {items.map((entry, i) => (
          <button
            key={entry.id}
            aria-pressed={i === index}
            onClick={() => set(i)}
          >
            <small>0{i + 1}</small>
            <span>
              {entry.title}
              <small>{entry.category}</small>
            </span>
            <ArrowRight size={20} />
          </button>
        ))}
      </div>
      <div className="feature">
        <div className="featureNav">
          <span>
            {index + 1} / {items.length}
          </span>
          <button
            className="icon"
            aria-label="Previous project"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="icon"
            aria-label="Next project"
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
        <div aria-live="polite">
          <div className="swap" key={p.id}>
            <a className="monitor" href={"/projects/" + p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                width="850"
                height="547"
                src={"/projects/" + p.preview.image + "-small.webp"}
                alt={p.preview.alt}
              />
            </a>
            <small>{p.preview.credit}</small>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="heading">
              <span>{p.stack.join(" · ")}</span>
              <a className="textlink" href={"/projects/" + p.id}>
                Explore project <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <noscript>
        {items.map((item) => (
          <a key={item.id} href={"/projects/" + item.id}>
            {item.title}
          </a>
        ))}
      </noscript>
    </div>
  );
}
