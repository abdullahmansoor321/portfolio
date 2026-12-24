"use client";

import { useEffect, useRef, useState } from "react";

const descriptions = [
  "Languages used to build applications, services and data workflows.",
  "Component-based interfaces, navigation and server-rendered pages.",
  "APIs, live events and application workflows.",
  "Relational and document models, plus vector retrieval.",
  "Embeddings, multimodal indexing and retrieval-augmented generation.",
  "Identity and access tools used in application development.",
  "Version control and containerized application delivery.",
];

const slots = [
  { x: "17%", y: "43%", delay: "-1s", depth: "38px" },
  { x: "43%", y: "25%", delay: "-3s", depth: "44px" },
  { x: "73%", y: "49%", delay: "-2s", depth: "40px" },
  { x: "43%", y: "76%", delay: "-4s", depth: "34px" },
];

function BlockMark({ group }) {
  const marks = [
    <path key="code" d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18"/>,
    <><rect key="window" x="2" y="4" width="20" height="16" rx="2"/><path key="lines" d="M2 9h20M6 6.5h1m2 0h1"/></>,
    <><rect key="server1" x="3" y="3" width="18" height="7" rx="2"/><rect key="server2" x="3" y="14" width="18" height="7" rx="2"/><path key="lights" d="M6 6.5h2m-2 11h2"/></>,
    <><ellipse key="db" cx="12" cy="5" rx="9" ry="3"/><path key="body" d="M3 5v13c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/></>,
    <><circle key="a" cx="4" cy="12" r="2"/><circle key="b" cx="12" cy="4" r="2"/><circle key="c" cx="12" cy="20" r="2"/><circle key="d" cx="20" cy="12" r="2"/><path key="links" d="m6 11 4-5m4 0 4 5m-12 2 4 5m4 0 4-5M6 12h12"/></>,
    <><circle key="identity" cx="12" cy="7" r="4"/><path key="profile" d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    <><path key="cube" d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/></>
  ];
  return <svg className="block-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{marks[group]}</svg>;
}

function Block({ label, slot, index, group }) {
  return <div className={`skill-block block-${index}`} style={{"--x":slot.x,"--y":slot.y,"--delay":slot.delay,"--depth":slot.depth}}>
    <div className="block-float"><div className="block-solid">
      <div className="block-face front"><BlockMark group={group}/><span>{label}</span></div>
      <div className="block-face back"/>
      <div className="block-face top"/>
      <div className="block-face bottom"/>
      <div className="block-face right"/>
      <div className="block-face left"/>
    </div></div>
  </div>;
}

export default function SkillSculpture({ groups }) {
  const [selected, setSelected] = useState(1);
  const [paused, setPaused] = useState(false);
  const stage = useRef(null);
  useEffect(() => {
    const element = stage.current;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = entry.isIntersecting ? "true" : "false";
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const move = event => {
    if (paused || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 16}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 22}deg`);
  };
  const reset = event => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };
  const [name, items] = groups[selected];
  return <div className="skill-explorer">
    <div className="skill-controls" aria-label="Choose a technology group">
      {groups.map(([label], i) => <button type="button" key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}>{label}</button>)}
    </div>
    <div ref={stage} className={`skill-stage palette-${selected}`} data-paused={paused} onPointerMove={move} onPointerLeave={reset}>
      <div className="stage-grid" aria-hidden="true"/>
      <div className="stage-objects" key={name} aria-hidden="true">
        {items.slice(0,4).map((label,i) => <Block key={label} label={label} slot={slots[i]} index={i} group={selected}/>)}
      </div>
      <button type="button" className="motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button>
    </div>
    <div className="skill-description" aria-live="polite">
      <h3>{name}</h3><p>{descriptions[selected]}</p>
      <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
    </div>
  </div>;
}
