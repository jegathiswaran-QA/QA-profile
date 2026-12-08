"use client";

import { type RefObject, useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

interface NavbarProps {
  activeSection: string;
  navHidden: boolean;
  scrolled: boolean;
  progressRef: RefObject<HTMLDivElement | null>;
  isLight: boolean;
  onToggleTheme: () => void;
  onOpenHire: () => void;
}

export function Navbar({
  activeSection,
  navHidden,
  scrolled,
  progressRef,
  isLight,
  onToggleTheme,
  onOpenHire,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement | null)?.closest(".nav")) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <>
      <div id="progress" ref={progressRef} aria-hidden="true" />
      <header
        className={`nav${navHidden && !menuOpen ? " hide" : ""}${scrolled ? " scrolled" : ""}`}
      >
        <div className="nav-shell">
          <a href="#home" className="logo">
            <span className="logo-mark" aria-hidden="true" />
            {PROFILE.brand}
            <span>.</span>
          </a>

          <nav className={menuOpen ? "open" : undefined}>
            <div className="nav-track">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={
                    activeSection === link.href.slice(1) ? "active" : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#hire"
              className="btn small nav-cta"
              data-open-hire
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onOpenHire();
              }}
            >
              Hire me
              <ArrowUpRight className="btn-ico" aria-hidden="true" />
            </a>
          </nav>

          <div className="nav-actions">
            <button
              id="theme"
              className="theme-switch"
              type="button"
              role="switch"
              aria-checked={isLight}
              aria-label={
                isLight ? "Switch to dark theme" : "Switch to light theme"
              }
              title="Switch theme"
              onClick={onToggleTheme}
            >
              <span className="ts-thumb" aria-hidden="true" />
              <span className="ts-icon ts-moon" aria-hidden="true">
                <Moon />
              </span>
              <span className="ts-icon ts-sun" aria-hidden="true">
                <Sun />
              </span>
            </button>

            <button
              id="burger"
              type="button"
              aria-label="Menu"
              aria-expanded={menuOpen}
              className={menuOpen ? "open" : undefined}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
