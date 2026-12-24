"use client";
import { useState, type CSSProperties } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { Step } from "@/data/paths";
export default function Workflow({ steps }: { steps: Step[] }) {
  const [index, select] = useState(0);
  const last = index === steps.length - 1;
  return (
    <section className="pathway">
      <h2>
        How it <em>works</em>
      </h2>
      <ol style={{ "--offset": index / (steps.length - 1) } as CSSProperties}>
        {steps.map(([label], i) => (
          <li key={label} className={i <= index ? "passed" : ""}>
            <button onClick={() => select(i)} aria-pressed={index === i}>
              <i />
              {label}
            </button>
          </li>
        ))}
      </ol>
      <div className="explanation">
        <div aria-live="polite">
          <div key={index}>
            <small>
              Example workflow · Step {index + 1} of {steps.length}
            </small>
            <p>{steps[index][1]}</p>
          </div>
        </div>
        <button
          className="textlink"
          onClick={() => select((index + 1) % steps.length)}
        >
          {last ? (
            <>
              Restart <RotateCcw size={16} />
            </>
          ) : (
            <>
              Next step <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
