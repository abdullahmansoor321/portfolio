import { ArrowDownRight, Download, ChevronDown, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Clock, Scene } from "./Scene";
import Social from "./Social";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="name">
      <Scene />
      <div className="wrap herowrap">
        <div className="intro">
          <p className="eyebrow">{profile.role}</p>
          <h1 id="name">
            Abdullah
            <br />
            <span>Mansoor</span>
          </h1>
          <p className="focusline">
            <span aria-hidden="true">&gt; </span>
            <span className="roles" aria-hidden="true">
              <span>Full-stack engineering</span>
              <span>Backend architecture</span>
              <span>Applied AI systems</span>
            </span>
            <span className="caret" aria-hidden="true" />
            <span className="sr-only">
              Full-stack engineering, backend architecture and applied AI systems
            </span>
          </p>
          <p className="introcopy">
            I build <strong>full-stack applications</strong> and{" "}
            <strong>AI systems</strong> that help people search, publish and
            manage their work.
          </p>
          <div className="actions">
            <a className="button" href="#projects">
              View projects <ArrowDownRight size={19} />
            </a>
            <a
              className="button ghost"
              href={profile.resume}
              target="_blank"
              rel="noopener"
            >
              Résumé <Download size={17} />
            </a>
          </div>
          <Social />
        </div>
        <div className="horizon">
          <a href="#about">
            <ChevronDown size={18} /> Scroll to explore
          </a>
          <span>
            <MapPin size={15} /> Karachi, Pakistan <i /> <Clock />
          </span>
        </div>
      </div>
    </section>
  );
}
