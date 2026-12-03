"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactProps {
  showTop: boolean;
}

export function Contact({ showTop }: ContactProps) {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <section id="contact" className="reveal">
        <h3 className="title">Let&apos;s work together</h3>
        <p className="center">
          I&apos;m open to QA opportunities. Based in {PROFILE.location}.
        </p>
        <div className="cta center-flex">
          <a className="btn" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <a
            className="btn ghost"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a className="btn ghost" href={PROFILE.phoneHref}>
            {PROFILE.phone}
          </a>
        </div>
      </section>

      <footer>
        © <span id="yr">{year}</span> {PROFILE.name}. All rights reserved.
      </footer>

      <button
        id="toTop"
        type="button"
        aria-label="Back to top"
        className={showTop ? "show" : undefined}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp />
      </button>
    </>
  );
}
