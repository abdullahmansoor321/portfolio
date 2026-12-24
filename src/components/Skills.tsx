"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Layers,
  Network,
  BrainCircuit,
  Database,
  ShieldCheck,
} from "lucide-react";
const skills = [
  {
    name: "Full-stack development",
    icon: Layers,
    tech: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "PHP",
      "Laravel",
    ],
    id: "content-flow",
    project: "ContentFlow",
    story:
      "An editor writes a draft, saves it through the API and publishes it to a paginated feed.",
    steps: ["Editor", "React", "Express", "MongoDB", "Feed"],
  },
  {
    name: "Backend & APIs",
    icon: Network,
    tech: [
      "Node.js",
      "Express",
      "NestJS",
      "Python",
      "FastAPI",
      "REST",
      "Socket.IO",
      "Supabase Edge Functions",
    ],
    id: "incident-dna",
    project: "Incident DNA",
    story:
      "The probe records an incident and queues an investigation so monitoring can continue while a worker reads the logs.",
    steps: ["Probe", "Incident", "Job queue", "Worker", "Report"],
  },
  {
    name: "Applied AI",
    icon: BrainCircuit,
    tech: [
      "Python",
      "PyTorch",
      "OpenCV",
      "WhisperX",
      "CLIP",
      "Sentence Transformers",
      "RAG",
      "LLM agents",
    ],
    id: "actordb",
    project: "ActorDB",
    story:
      "CLIP indexes sampled frames alongside their timestamps. A text query can lead the viewer straight to a matching scene.",
    steps: ["Video", "OpenCV", "CLIP", "ChromaDB", "Seek"],
  },
  {
    name: "Data & retrieval",
    icon: Database,
    tech: [
      "SQL",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Mongoose",
      "pgvector",
      "ChromaDB",
      "Inngest",
    ],
    id: "bindery",
    project: "Bindery",
    story:
      "A page edit triggers background indexing. Retrieval checks the workspace before the assistant receives any passages.",
    steps: ["Page", "Inngest", "MiniLM", "pgvector", "Search"],
  },
  {
    name: "Access & delivery",
    icon: ShieldCheck,
    tech: [
      "JWT",
      "RBAC",
      "Firebase Auth",
      "Supabase Auth",
      "Passport.js",
      "Docker",
      "Git",
      "Cloudinary",
    ],
    id: "cohesance",
    project: "Cohesance",
    story:
      "The attendance workflow checks the reporting relationship before an approver can act on a missing entry.",
    steps: ["Employee", "Request", "Policy", "Approval", "Record"],
  },
];
export default function Skills() {
  const [index, select] = useState(0);
  const blueprint = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = blueprint.current!;
    const observer = new IntersectionObserver(
      ([entry]) => panel.classList.toggle("visible", entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);
  const current = skills[index];
  return (
    <section className="chapter wrap" id="skills">
      <p className="eyebrow">Skills</p>
      <h2>
        Engineering <em>toolkit</em>
      </h2>
      <div className="skillset">
        <div className="skillbuttons">
          {skills.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon size={22} />
              {name}
              <span>0{i + 1}</span>
            </button>
          ))}
        </div>
        <div className="blueprint" ref={blueprint} aria-live="polite">
          <div key={index}>
            <ul className="tags">
              {current.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <svg
              viewBox="0 0 500 163"
              className="circuit"
              role="img"
              aria-label={current.steps.join(" to ")}
            >
              {[0, 1, 2, 3].map((i) => (
                <g
                  key={i}
                  transform={
                    "translate(" +
                    (50 + i * 100) +
                    " " +
                    (i % 2 ? 111 : 44) +
                    ") scale(1 " +
                    (i % 2 ? -1 : 1) +
                    ")"
                  }
                >
                  <path d="M0 0 H28 Q50 0 50 22 V45 Q50 67 72 67 H100" />
                  <path
                    className="wire"
                    d="M0 0 H28 Q50 0 50 22 V45 Q50 67 72 67 H100"
                    style={{ animationDelay: i * 0.24 + "s" }}
                  />
                </g>
              ))}
              {current.steps.map((label, i) => (
                <g
                  key={label}
                  transform={
                    "translate(" +
                    (50 + i * 100) +
                    " " +
                    (i % 2 ? 111 : 44) +
                    ")"
                  }
                >
                  <circle r={15} />
                  <circle r={5} />
                  <text y={i % 2 ? 38 : -28}>{label}</text>
                </g>
              ))}
            </svg>
            <a className="textlink" href={"/projects/" + current.id}>
              {current.project}
              <ArrowUpRight size={17} />
            </a>
            <p>{current.story}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
