import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
export default function Social() {
  return (
    <div className="social">
      <a
        href={profile.github}
        aria-label="GitHub"
        target="_blank"
        rel="noopener"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="currentColor"
        >
          <path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.6.1.8-.3.8-.6v-2.3c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.4-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11.7 11.7 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href={profile.linkedin}
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener"
      >
        <svg
          width="21"
          height="21"
          fill="currentColor"
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <path
            d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1ZM5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 6.5 4ZM10 9v10h3v-5.2c0-3 3.6-3.1 3.6 0V19h3v-6c0-5.2-5-5-6.6-2.6V9z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Abdullah">
        <Mail size={22} />
      </a>
    </div>
  );
}
