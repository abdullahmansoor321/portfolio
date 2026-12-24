"use client";

import Image from "next/image";
import { liveUrl } from "@/data/deployments";
import SkillSculpture from "./SkillSculpture";
import SystemSketch from "./SystemSketch";
import { useEffect, useRef, useState } from "react";

const groups = [
  ["Languages", ["TypeScript", "JavaScript", "Python", "PHP", "SQL"]],
  ["Frontend", ["React", "Next.js", "Blade", "Tailwind CSS", "Zustand"]],
  ["Backend & data", ["Node.js", "NestJS", "Express", "Laravel", "PostgreSQL", "MongoDB", "Prisma", "Supabase"]],
  ["Applied AI & tools", ["PyTorch", "OpenCV", "WhisperX", "CLIP", "pgvector", "Docker", "Git", "Inngest"]],
];

function Icon({ name, size = 18 }) {
  if (name === "github") return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.24.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.58 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.12 2.95.71.78 1.15 1.78 1.15 3 0 4.27-2.62 5.21-5.11 5.49.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.53A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  const paths = {
    repo: <><path d="M5 3h13a2 2 0 0 1 2 2v15H7a3 3 0 0 1-3-3V5a2 2 0 0 1 1-2Z"/><path d="M4 17a3 3 0 0 1 3-3h13M8 3v8"/></>,
    arrow: <><path d="M7 17 17 7M8 7h9v9"/></>,
    code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const tabs = [["Overview", "about"], ["Repositories", "projects"], ["Experience", "experience"], ["Education", "education"], ["Contact", "contact"]];

function Header({ profile }) {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -65% 0px" });
    for (const [, id] of tabs) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return <header className="site-header">
    <div className="github-bar">
      <div className="github-bar-inner">
        <a className="github-mark" href={profile.github} target="_blank" rel="noreferrer" aria-label="Abdullah’s GitHub profile"><Icon name="github" size={30}/></a>
        <span className="bar-divider"/>
        <a className="brand" href="#about">abdullahmansoor321 <span className="brand-divider">/</span> <strong>portfolio</strong></a>
        <a className="bar-profile" href={profile.github} target="_blank" rel="noreferrer">View on GitHub <Icon name="arrow" size={14}/></a>
      </div>
    </div>
    <nav className="profile-tabs" aria-label="Profile navigation">
      <div>{tabs.map(([label,id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>)}</div>
    </nav>
  </header>;
}

function SectionTitle({ title, description }) {
  return <div className="section-heading"><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function ProfileSidebar({ profile }) {
  return <aside className="profile-sidebar" aria-label="Profile">
    <div className="profile-avatar"><Image src={profile.avatar} width={640} height={640} unoptimized priority alt="Illustrated portrait of Abdullah Mansoor"/></div>
    <h1>Abdullah Mansoor</h1>
    <p className="profile-handle">abdullahmansoor321</p>
    <p className="profile-bio">{profile.role} working across full-stack applications, software architecture and applied AI.</p>
    <a href={profile.resume} download className="button profile-resume"><Icon name="download" size={16}/> Download résumé</a>
    <div className="profile-meta">
      <span><Icon name="pin" size={16}/> Karachi, Pakistan</span>
      <a href={`mailto:${profile.email}`}>✉ <span>{profile.email}</span></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">in <span>LinkedIn</span> <Icon name="arrow" size={13}/></a>
    </div>
  </aside>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={ref} className="case-dialog" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-labelledby="case-title">
    <div className="case-content">
      <div className="case-top"><span><Icon name="repo"/> Project case study</span><button className="icon-button" aria-label="Close case study" onClick={() => ref.current.close()}><Icon name="close"/></button></div>
      <div className="case-body">
        <div className="case-category">{project.category}</div>
        <h2 id="case-title">{project.title}</h2>
        <p className="case-lead">{project.summary}</p>
        <div className="case-meta"><span><strong>Role</strong> {project.role}</span>{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer" className="button primary"><Icon name="github"/> View source <Icon name="arrow" size={14}/></a> : <span>Source unavailable</span>}{liveUrl(project.id) && <a className="button" href={liveUrl(project.id)} target="_blank" rel="noreferrer">Live site <Icon name="arrow" size={14}/></a>}</div>
        <section><h3>The problem</h3><p>{project.problem}</p></section>
        <section><h3>Approach</h3><p>{project.approach}</p></section>
        <section><h3>My contribution</h3><p>{project.contribution}</p></section>
        <section><h3>System design</h3><SystemSketch id={project.id} title={project.title}/></section>
        {project.steps?.length > 0 && <section><h3>How it works</h3>
          <ol className="flow">{project.steps.map(([label, description], i) => <li key={label}><span className="flow-number">{String(i+1).padStart(2,"0")}</span><div><strong>{label}</strong><p>{description}</p></div></li>)}</ol>
        </section>}
        <section><h3>Engineering decisions</h3><div className="decisions">{project.decisions.map(([label, description]) => <article key={label}><h4>{label}</h4><p>{description}</p></article>)}</div></section>
        <section><h3>Stack</h3><div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></section>
      </div>
    </div>
  </dialog>;
}

function ProjectBrowser({ projects }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const categories = ["All", ...new Set(projects.map(p => p.category))];
  const filtered = projects.filter(p => (category === "All" || p.category === category) &&
    [p.title, p.summary, p.category, ...p.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.replace("#project-", "");
      setSelected(projects.find(p => p.id === id) || null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [projects]);
  const open = (e, p) => {
    e.preventDefault();
    trigger.current = e.currentTarget;
    window.history.replaceState(null, "", `#project-${p.id}`);
    setSelected(p);
  };
  const close = () => {
    setSelected(null);
    window.history.replaceState(null, "", "#projects");
    requestAnimationFrame(() => trigger.current?.focus({preventScroll:true}));
  };
  return <>
    <div className="project-tools">
      <label className="search-field"><Icon name="search"/><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects or technologies" value={query} onChange={e => setQuery(e.target.value)}/></label>
      <div className="filters" aria-label="Filter projects">{categories.map(c => <button key={c} aria-pressed={category === c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div>
    </div>
    <p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
    <div className="project-grid">
      {filtered.map(p => <article key={p.id} className="project-card">
        <div className="repo-heading">
          <Icon name="repo" size={16}/>
          <h3><a href={`#project-${p.id}`} onClick={e => open(e,p)}>{p.title}</a></h3>
          {p.repo && <span className="visibility">Public</span>}
        </div>
        <p>{p.summary}</p>
        <div className="repo-topics">{p.stack.slice(0,3).map(s => <span key={s}>{s}</span>)}</div>
        <div className="card-links"><a href={`#project-${p.id}`} onClick={e => open(e,p)}>Case study <Icon name="arrow" size={14}/></a>{p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`Source for ${p.title} on GitHub`}><Icon name="github" size={16}/> Source</a> : <span className="source-unavailable">Source unavailable</span>}</div>
      </article>)}
    </div>
    {!filtered.length && <div className="empty">No projects match this search. <button onClick={() => {setQuery("");setCategory("All");}}>Clear filters</button></div>}
    {selected && <ProjectDialog key={selected.id} project={selected} onClose={close}/>}
  </>;
}

export default function PortfolioUI({ profile, roles, education, projects, summary, groups }) {
  return <>
    <a className="skip-link" href="#about">Skip to content</a>
    <Header profile={profile}/>
    <div className="profile-layout">
      <ProfileSidebar profile={profile}/>
      <main className="profile-main">
        <section id="about" className="readme-panel">
          <div className="readme-bar"><Icon name="code" size={17}/><span>abdullahmansoor321 / <strong>README.md</strong></span></div>
          <div className="readme-body">
            <h2>About me</h2>
            <p>{summary}</p>
            <p>At ARYTECH, I developed an internal HR management system from its database design through cloud deployment. I also contributed to ActorDB’s video analysis pipeline and now work on frontend and backend assignments at ITS.</p>
            <h2 id="stack">Technology stack</h2>
            <SkillSculpture groups={groups}/>
          </div>
        </section>
        <section id="projects" className="content-section">
          <SectionTitle title="Repositories" description="Project case studies, implementation details and source links."/>
          <ProjectBrowser projects={projects}/>
        </section>
        <section id="experience" className="content-section">
          <SectionTitle title="Experience"/>
          <div className="timeline">{roles.map(({period, company, team, role, intro, work, stack}) => <article className="timeline-item" key={company}>
            <div className="timeline-date">{period}</div><div><h3>{role}</h3><div className="company">{company}{team && ` · ${team}`}</div><p>{intro}</p>
              <ul className="experience-work">{work.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="tags">{stack.map(item => <span key={item}>{item}</span>)}</div>
            </div>
          </article>)}</div>
        </section>
        <section id="education" className="content-section">
          <SectionTitle title="Education"/>
          <div className="education-grid">{education.map(([period, institution, degree]) => <article className="stack-card" key={institution}><div className="timeline-date">{period}</div><h3>{institution}</h3><p>{degree}</p></article>)}</div>
        </section>
        <section id="contact" className="content-section contact-section">
          <SectionTitle title="Contact" description="Get in touch about engineering roles and projects."/>
          <div className="hero-actions"><a className="button primary" href={`mailto:${profile.email}`}>Email me <Icon name="arrow" size={15}/></a><a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" size={15}/></a><a className="button" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/> GitHub</a></div>
        </section>
      </main>
    </div>
    <footer className="footer"><div><span>Abdullah Mansoor</span><a href="#about">Back to top ↑</a></div></footer>
  </>;
}
