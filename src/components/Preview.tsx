"use client";
import { useRef, useState, useEffect } from "react";
import { Maximize, X } from "lucide-react";
import type { Project } from "@/data/projects";
type Props = Project["preview"] & { embed: string | null };

export default function Preview({ image, alt, credit, embed }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [mode, change] = useState<"closed" | "connecting" | "open" | "failed">(
    "closed",
  );
  const src = "/projects/" + image;
  const active = mode === "connecting" || mode === "open";
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => change("failed"), 10000);
    // Load alone also fires for several kinds of blocked cross-origin pages.
    function receive(e: MessageEvent) {
      if (
        frame.current &&
        frame.current.contentWindow === e.source &&
        e.data === "preview:ready"
      ) {
        clearTimeout(timer);
        change("open");
      }
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") change("closed");
    }
    window.addEventListener("message", receive);
    window.addEventListener("keydown", escape);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      window.removeEventListener("keydown", escape);
    };
  }, [active]);
  return (
    <>
      <figure>
        <a
          href={src + ".webp"}
          onClick={(event) => {
            event.preventDefault();
            dialog.current?.showModal();
          }}
          className="monitor"
          aria-label="Enlarge preview"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src + ".webp"}
            srcSet={src + "-small.webp 850w, " + src + ".webp 1848w"}
            sizes="(max-width:740px) 90vw, 82vw"
            alt={alt}
            width="1848"
            height="1190"
            fetchPriority="high"
          />
          <Maximize size={20} />
        </a>
        <figcaption>{credit}</figcaption>
      </figure>
      <dialog className="zoom" ref={dialog} aria-label="Project preview">
        <button
          className="icon"
          onClick={() => dialog.current?.close()}
          aria-label="Close preview"
        >
          <X />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" alt={alt} src={src + ".webp"} />
      </dialog>
      {embed && (
        <div className="live">
          <button
            className="button"
            onClick={() => change(active ? "closed" : "connecting")}
          >
            {active ? "Close live preview" : "Load live preview"}
          </button>
          <p role="status">
            {mode === "connecting"
              ? "Connecting…"
              : mode === "failed"
                ? "Preview unavailable. Use Live site or the local preview above."
                : ""}
          </p>
          {active && (
            <iframe
              hidden={mode !== "open"}
              ref={frame}
              src={embed}
              sandbox="allow-scripts"
              referrerPolicy="no-referrer"
              title="Public project preview"
              onError={() => change("failed")}
            />
          )}
        </div>
      )}
    </>
  );
}
