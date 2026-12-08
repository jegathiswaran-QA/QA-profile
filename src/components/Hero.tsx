"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Download, Mail, Sparkles } from "lucide-react";
import { BASE_PATH, PROFILE, QA_TABS } from "@/data/portfolio";

const PLATFORM_TAB_MAP: Record<string, number> = {
  Web: 0,
  Android: 1,
  iOS: 1,
  Flutter: 1,
  "Antigravity AI": 2,
};

interface HeroProps {
  onOpenHire: () => void;
}

export function Hero({ onOpenHire }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [typedText, setTypedText] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const pausedRef = useRef(false);

  // Snappy typing effect
  useEffect(() => {
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = PROFILE.typedWords[wordIdx];
      setTypedText(word.slice(0, charIdx));

      if (!deleting && charIdx === word.length) {
        deleting = true;
        timer = setTimeout(tick, 1050);
        return;
      }
      if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % PROFILE.typedWords.length;
      }
      charIdx += deleting ? -1 : 1;
      timer = setTimeout(tick, deleting ? 24 : 52);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  // Auto-cycle QA Release Gate tabs
  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current && !document.hidden) {
        setActiveTab((prev) => (prev + 1) % QA_TABS.length);
      }
    }, 3800);
    return () => clearInterval(id);
  }, []);

  // Pointer spotlight & subtle 3D tilt
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const hero = heroRef.current;
    const card = cardRef.current;

    const onHeroMove = (e: PointerEvent) => {
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--hx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--hy", `${e.clientY - r.top}px`);
    };

    const onCardMove = (e: PointerEvent) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--cx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--cy", `${(y * 100).toFixed(1)}%`);
      card.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    };

    const onCardLeave = () => {
      if (!card) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };

    hero?.addEventListener("pointermove", onHeroMove, { passive: true });
    card?.addEventListener("pointermove", onCardMove, { passive: true });
    card?.addEventListener("pointerleave", onCardLeave);

    return () => {
      hero?.removeEventListener("pointermove", onHeroMove);
      card?.removeEventListener("pointermove", onCardMove);
      card?.removeEventListener("pointerleave", onCardLeave);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hb-mesh" />
        <div className="hb-grid" />
        <div className="hb-dots" />
        <div className="hb-spot" id="heroSpot" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hello">Hi, I&apos;m</p>
          <h1>{PROFILE.name}</h1>
          <h2>
            <span className="role-pill">
              <Sparkles aria-hidden="true" />
              {PROFILE.role}
            </span>
            <span className="typed-line">
              I ensure <span id="typed">{typedText}</span>
              <span className="cursor">|</span>
            </span>
          </h2>
          <p className="lead">{PROFILE.lead}</p>

          <div className="cta">
            <a
              href="#hire"
              className="btn"
              data-open-hire
              onClick={(e) => {
                e.preventDefault();
                onOpenHire();
              }}
            >
              Get in touch
              <ArrowUpRight className="btn-ico" aria-hidden="true" />
            </a>
            <a href={`${BASE_PATH}/resume.pdf`} className="btn ghost" download>
              <Download className="btn-ico" aria-hidden="true" />
              Download Resume
            </a>
            <a
              className="soc"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              className="soc"
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
            >
              <Mail />
            </a>
          </div>

          <div className="platforms" aria-label="Platforms and expertise">
            {PROFILE.platforms.map((platform) => {
              const targetTab = PLATFORM_TAB_MAP[platform] ?? 0;
              const isSelected = activeTab === targetTab;
              return (
                <button
                  key={platform}
                  type="button"
                  className={`platform-chip${isSelected ? " active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    pausedRef.current = true;
                    setActiveTab(targetTab);
                  }}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hero-stage">
          <div
            className="qa-card"
            id="qaCard"
            data-spotlight
            ref={cardRef}
            onPointerEnter={() => {
              pausedRef.current = true;
            }}
            onPointerLeave={() => {
              pausedRef.current = false;
            }}
          >
            <div className="qa-top">
              <div className="qa-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className="qa-title">QA Release Gate</span>
              <span className="qa-live">
                <i />
                ALL PASSING
              </span>
            </div>

            <div
              className="qa-tabs"
              role="tablist"
              aria-label="QA focus areas"
              style={{ "--tab": activeTab } as CSSProperties}
            >
              <span className="qa-tab-thumb" aria-hidden="true" />
              {QA_TABS.map((tab, idx) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={`qa-tab${activeTab === idx ? " active" : ""}`}
                  onClick={() => {
                    pausedRef.current = true;
                    setActiveTab(idx);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="qa-body">
              {QA_TABS.map((tab, idx) => (
                <div
                  key={tab.key}
                  className={`qa-pane${activeTab === idx ? " active" : ""}`}
                >
                  {tab.rows.map((row, rIdx) => (
                    <div
                      key={row.label}
                      className="qa-row"
                      style={{ "--r": rIdx } as CSSProperties}
                    >
                      <span>
                        <em>
                          <Check aria-hidden="true" />
                        </em>
                        {row.label}
                      </span>
                      <b>{row.status}</b>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="qa-foot">
              <div className="qa-ring" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <circle className="track" cx="22" cy="22" r="18" />
                  <circle className="fill" cx="22" cy="22" r="18" />
                </svg>
                <span>99%</span>
              </div>
              <div className="qa-metrics">
                <div>
                  <strong>3+ Years</strong>
                  <small>QA Experience</small>
                </div>
                <div>
                  <strong>9 Domains</strong>
                  <small>End-to-End Tested</small>
                </div>
                <div>
                  <strong>4 Stacks</strong>
                  <small>Web · Mobile · AI</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-ind" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
