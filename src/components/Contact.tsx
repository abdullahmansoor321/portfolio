"use client";
import { useState } from "react";
import { Copy, Check, ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import Social from "./Social";
export default function Contact() {
  const [status, update] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      update("Copied");
    } catch {
      update("Select the email address to copy it.");
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>
          Let’s <em>connect.</em>
        </h2>
        <div className="email">
          <a href={"mailto:" + profile.email}>
            {profile.email}
            <ArrowUpRight />
          </a>
          <button className="icon" onClick={copy} aria-label="Copy email">
            {status === "Copied" ? <Check /> : <Copy size={18} />}
          </button>
          <small role="status">{status}</small>
        </div>
        <div className="end">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Social />
          <a href="#top" className="icon" aria-label="Back to top">
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
