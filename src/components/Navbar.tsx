"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CodeXml,
  Menu,
  Search,
  X,
  Mail,
  ArrowRight,
  FileDown,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const links = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

export default function Navbar({
  work,
}: {
  work: { id: string; title: string }[];
}) {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const [query, setQuery] = useState("");
  const menu = useRef<HTMLDialogElement>(null);
  const hire = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const entries = [
    ...links.map((name) => ({ name, url: "/#" + name.toLowerCase() })),
    ...work.map((p) => ({ name: p.title, url: "/projects/" + p.id })),
    { name: "Résumé", url: profile.resume },
  ];
  const matches = entries.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main>section[id],footer"),
    );
    function refresh() {
      header.current?.classList.toggle("solid", window.scrollY > 20);
      const current =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
          ? sections.at(-1)
          : sections
              .filter(
                (el) =>
                  el.getBoundingClientRect().top < window.innerHeight * 0.35,
              )
              .pop();
      setActive(current?.id ?? "");
    }
    const observer = new IntersectionObserver(refresh, {
      rootMargin: "-32% 0px -63%",
    });
    sections.forEach((el) => observer.observe(el));
    const top = new IntersectionObserver(([e]) =>
      header.current?.classList.toggle("solid", !e.isIntersecting),
    );
    top.observe(document.getElementById("top")!);
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (menu.current?.open) menu.current.close();
        else if (!document.querySelector("dialog[open]"))
          menu.current?.showModal();
      }
    }
    document.addEventListener("keydown", keys);
    window.addEventListener("scrollend", refresh);
    refresh();
    return () => {
      window.removeEventListener("scrollend", refresh);
      observer.disconnect();
      top.disconnect();
      document.removeEventListener("keydown", keys);
    };
  }, [pathname]);
  return (
    <>
      <div id="top" />
      <header ref={header}>
        <div className="wrap navrow">
          <Link className="brand" href="/#home" prefetch={false}>
            <CodeXml size={29} strokeWidth={2.6} />
            abdullah<span>.dev</span>
          </Link>
          <nav>
            {links.map((label) => (
              <a
                key={label}
                href={"/#" + label.toLowerCase()}
                aria-current={
                  active === label.toLowerCase() ? "location" : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="icon openmenu"
              aria-label="Search and navigate"
              title="Quick navigation (Ctrl / ⌘ K)"
              onClick={() => menu.current?.showModal()}
            >
              <Search size={20} />
              <Menu size={23} />
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                hire.current?.showModal();
              }}
              className="button small"
            >
              Hire me <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="progress" />
      </header>
      <dialog
        className="palette"
        ref={menu}
        aria-label="Quick navigation"
        onClose={() => setQuery("")}
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current?.close();
        }}
      >
        <div>
          <div className="search">
            <Search />
            <input
              aria-label="Find a section or project"
              placeholder="Find a section or project"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && matches.length)
                  menu.current?.querySelector("a")?.click();
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  menu.current?.querySelector("a")?.focus();
                }
              }}
            />
            <button
              className="icon"
              aria-label="Close navigation"
              onClick={() => menu.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="results">
            {matches.map((item) => (
              <a
                key={item.name}
                href={item.url}
                onClick={() => menu.current?.close()}
              >
                {item.name}
                <ArrowRight size={16} />
              </a>
            ))}
            {!matches.length && <p>No matches. Try a project name.</p>}
          </div>
          <small>Ctrl / ⌘ K to toggle · Esc to close</small>
        </div>
      </dialog>
      <dialog
        className="hire"
        ref={hire}
        aria-labelledby="hire-title"
        onClick={(e) => {
          if (e.currentTarget === e.target) hire.current?.close();
        }}
      >
        <div>
          <button
            className="icon dismiss"
            aria-label="Close contact options"
            onClick={() => hire.current?.close()}
          >
            <X />
          </button>
          <h2 id="hire-title">Let’s talk.</h2>
          <p>
            Have a role or project in mind? Send me a little about the team and
            what you’re building.
          </p>
          <a
            className="button"
            href={
              "mailto:" + profile.email + "?subject=Engineering%20opportunity"
            }
          >
            <Mail size={18} />
            Email Abdullah
          </a>
          <a
            className="button ghost"
            href={profile.linkedin}
            target="_blank"
            rel="noopener"
          >
            Connect on LinkedIn <ArrowUpRight size={18} />
          </a>
          <a className="textlink" href={profile.resume} download>
            <FileDown size={17} />
            Download CV
          </a>
        </div>
      </dialog>
    </>
  );
}
