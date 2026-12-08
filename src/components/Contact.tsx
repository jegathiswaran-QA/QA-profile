"use client";

import { type RefObject, useEffect, useState } from "react";
import { ArrowUpRight, ChevronUp, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactProps {
  showTop: boolean;
  topRingRef: RefObject<SVGCircleElement | null>;
  onOpenHire: () => void;
}

export function Contact({ showTop, topRingRef, onOpenHire }: ContactProps) {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <section id="contact" className="reveal">
        <div className="contact-box" data-spotlight>
          <h3>Let&apos;s work together</h3>
          <p className="center">
            Looking for a detail-oriented QA Engineer for Android, iOS, Web,
            Flutter, or AI-assisted automation? Based in {PROFILE.location}.
          </p>
          <div className="cta center-flex">
            <button
              type="button"
              className="btn contact-primary"
              onClick={onOpenHire}
            >
              Send an enquiry
              <ArrowUpRight className="btn-ico" aria-hidden="true" />
            </button>
            <a className="btn ghost" href={`mailto:${PROFILE.email}`}>
              <Mail className="btn-ico" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <a
              className="btn ghost"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight className="btn-ico" aria-hidden="true" />
            </a>
            <a className="btn ghost" href={PROFILE.phoneHref}>
              <Phone className="btn-ico" aria-hidden="true" />
              {PROFILE.phone}
            </a>
          </div>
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
        <svg className="top-ring" viewBox="0 0 46 46" aria-hidden="true">
          <circle className="track" cx="23" cy="23" r="20" />
          <circle ref={topRingRef} className="fill" cx="23" cy="23" r="20" />
        </svg>
        <ChevronUp className="top-ico" />
      </button>
    </>
  );
}
