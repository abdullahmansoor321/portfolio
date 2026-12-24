import { roles, education } from "@/data/profile";
import { GraduationCap, Plus } from "lucide-react";
export function Experience() {
  return (
    <section className="chapter wrap history" id="experience">
      <div>
        <p className="eyebrow">Experience</p>
        <h2>
          Where I’ve
          <br />
          <em>worked</em>
        </h2>
      </div>
      <div className="timeline">
        {roles.map(([period, company, title, body], i) => (
          <details key={company} open={i === 0}>
            <summary>
              <small>{period}</small>
              <h3>{company}</h3>
              <span>{title}</span>
              <Plus />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Education() {
  return (
    <section id="education" className="chapter wrap history">
      <div>
        <p className="eyebrow">Education</p>
        <h2>
          Academic
          <br />
          <em>background</em>
        </h2>
      </div>
      <div>
        {education.map(([period, school, degree]) => (
          <div className="school" key={school}>
            <GraduationCap size={26} />
            <div>
              <small>{period} · Karachi</small>
              <h3>{school}</h3>
              <p>{degree}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
