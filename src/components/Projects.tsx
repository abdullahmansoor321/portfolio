import { projects } from "@/data/projects";
import Showcase from "./Showcase";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
export default function Projects() {
  return (
    <section className="chapter wrap" id="projects">
      <p className="eyebrow">Projects</p>
      <div className="heading">
        <h2>
          Selected <em>work</em>
        </h2>
        <a
          className="textlink"
          target="_blank"
          rel="noopener"
          href={profile.github}
        >
          GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <Showcase
        items={projects.map(
          ({ title, id, category, preview, color, summary, stack }) => ({
            title,
            id,
            category,
            preview,
            color,
            summary,
            stack: stack.slice(0, 4),
          }),
        )}
      />
    </section>
  );
}
