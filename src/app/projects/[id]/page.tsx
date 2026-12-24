import { projects, deployment } from "@/data/projects";
import { paths } from "@/data/paths";
import Workflow from "@/components/Workflow";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import Preview from "@/components/Preview";
import type { CSSProperties } from "react";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}
async function getProject({ params }: Props) {
  const { id } = await params;
  return projects.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return { title: p.title, description: p.summary };
}
export default async function Page(props: Props) {
  const p = await getProject(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const { live, embed } = deployment(p);
  return (
    <article
      className="wrap project"
      style={{ "--project": p.color } as CSSProperties}
    >
      <a className="textlink" href={"/?project=" + p.id + "#projects"}>
        <ArrowLeft size={17} /> All projects
      </a>
      <p className="eyebrow">{p.category}</p>
      <h1>{p.title}</h1>
      <div className="heading">
        <p>{p.summary}</p>
        <div className="actions">
          {live && (
            <a
              className="button"
              target="_blank"
              rel="noopener noreferrer"
              href={live}
            >
              Live site <ArrowUpRight size={17} />
            </a>
          )}
          <a
            className="button ghost"
            href={p.repo}
            target="_blank"
            rel="noopener"
          >
            Source code <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <Preview {...p.preview} embed={embed} />
      {p.id === "cipher-chat" && (
        <small>
          The app displays an E2E label. Its source verifies authenticated
          sessions. End-to-end encryption remains unverified.
        </small>
      )}
      <Workflow steps={paths[p.id]} />
      <div className="deconstruct">
        <aside>
          <h3>Contribution</h3>
          <p>{p.role}</p>
          <h3>Toolkit</h3>
          <ul className="tags">
            {p.stack.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
        <div>
          {p.decisions.map(([title, content]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{content}</p>
            </section>
          ))}
        </div>
      </div>
      <a className="next" href={"/projects/" + next.id}>
        <small>Next project</small>
        <h2>{next.title}</h2>
        <ArrowRight />
      </a>
    </article>
  );
}
