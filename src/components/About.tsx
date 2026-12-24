import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import Image from "next/image";
export default function About() {
  return (
    <section id="about" className="wrap chapter about">
      <div>
        <p className="eyebrow">About me</p>
        <h2>
          From the first schema
          <br /> to the <em>final screen.</em>
        </h2>
        <div className="byline">
          <Image
            src="/avatar.png"
            alt="Original illustrated avatar of Abdullah"
            width={56}
            height={56}
          />
          <div>
            Abdullah Mansoor<small>Karachi, Pakistan</small>
          </div>
        </div>
      </div>
      <div className="prose">
        <p>
          My first question is usually about the data. Who can change an
          attendance record? Which documents should an AI assistant be allowed
          to read?
        </p>
        <p>
          I’m a Computer Systems Engineer from NED University. At ARYTECH, I
          took an internal HR system from its database design to a cloud VM. For
          my final-year project, my team and I made videos searchable by
          dialogue and scene.
        </p>
        <p>
          I’m currently a Trainee Software Engineer at Information Technology
          Services, working with React, Next.js, PHP and Laravel in the Xolva
          department.
        </p>
        <a
          className="textlink"
          href={profile.resume}
          target="_blank"
          rel="noopener"
        >
          Read my résumé <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
