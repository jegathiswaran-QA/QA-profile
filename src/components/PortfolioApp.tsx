"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/data/portfolio";
import { About } from "./About";
import { Awards } from "./Awards";
import { Contact } from "./Contact";
import { Domains } from "./Domains";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { CertModal, HireModal } from "./Modals";
import { Navbar } from "./Navbar";
import { Skills } from "./Skills";

export function PortfolioApp() {
  const progressRef = useRef<HTMLDivElement>(null);
  const topRingRef = useRef<SVGCircleElement>(null);
  const [isLight, setIsLight] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  // Sync theme with body class set by inline pre-hydration script
  useEffect(() => {
    setIsLight(document.body.classList.contains("light"));
  }, []);

  const toggleTheme = useCallback(() => {
    document.body.classList.toggle("light");
    const nextLight = document.body.classList.contains("light");
    localStorage.theme = nextLight ? "light" : "dark";
    setIsLight(nextLight);
  }, []);

  // Scroll progress (direct DOM transform + ring), sticky nav visibility, back-to-top, timeline fill
  useEffect(() => {
    const tl = document.querySelector<HTMLElement>(".timeline");
    const ringLen = 125.66;
    let lastY = window.scrollY;
    let lastShowTop = lastY > 500;
    let lastScrolled = lastY > 24;
    let lastNavHidden = false;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      if (topRingRef.current) {
        topRingRef.current.style.strokeDashoffset = `${ringLen * (1 - progress)}`;
      }

      const nextShowTop = y > 500;
      if (nextShowTop !== lastShowTop) {
        lastShowTop = nextShowTop;
        setShowTop(nextShowTop);
      }

      const nextScrolled = y > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      const nextNavHidden = y > lastY && y > 300;
      if (nextNavHidden !== lastNavHidden) {
        lastNavHidden = nextNavHidden;
        setNavHidden(nextNavHidden);
      }
      lastY = y;

      if (tl) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (window.innerHeight * 0.72 - r.top) / r.height),
        );
        tl.style.setProperty("--tl", `${p * 100}%`);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Single RAF-throttled pointermove spotlight tracker for desktop cards
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    let activeCard: HTMLElement | null = null;
    let pendingX = 0;
    let pendingY = 0;
    let rafId = 0;

    const flush = () => {
      rafId = 0;
      if (!activeCard) return;
      const r = activeCard.getBoundingClientRect();
      activeCard.style.setProperty("--mx", `${pendingX - r.left}px`);
      activeCard.style.setProperty("--my", `${pendingY - r.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-spotlight]",
      );
      if (!card) {
        activeCard = null;
        return;
      }
      activeCard = card;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Fast one-shot IntersectionObservers for reveals, skill groups, count-ups, and nav spy
  useEffect(() => {
    // 1) Section reveals (one-shot so scrolling back never stalls)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "40px 0px 80px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((s) => io.observe(s));

    // 2) Skills groups reveal in bento layout
    const skillIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            skillIO.unobserve(e.target);
          }
        });
      },
      { rootMargin: "40px 0px 80px 0px", threshold: 0.01 },
    );
    document.querySelectorAll(".sgroup").forEach((g) => skillIO.observe(g));

    // 3) Count-up numbers (one-shot, snappy)
    const countTimers = new WeakMap<HTMLElement, ReturnType<typeof setInterval>>();
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const n = Number(el.dataset.count || 0);
          cio.unobserve(el);

          let v = 0;
          el.textContent = "0";
          const t = setInterval(
            () => {
              v += 1;
              el.textContent = String(v);
              if (v >= n) clearInterval(t);
            },
            n > 5 ? 55 : 130,
          );
          countTimers.set(el, t);
        });
      },
      { threshold: 0.25 },
    );
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

    // 4) Active nav link spy (including #home to clear selection at top)
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveSection(e.target.id === "home" ? "" : e.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    const homeTarget = document.getElementById("home");
    if (homeTarget) spy.observe(homeTarget);
    NAV_LINKS.forEach((l) => {
      const target = document.getElementById(l.href.slice(1));
      if (target) spy.observe(target);
    });

    // 5) Crisp staggered child reveals (one-shot)
    const rvIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            rvIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "40px 0px 100px 0px" },
    );

    const tag = (sel: string, cls: string, step = 0.05, cycle = 0) => {
      document.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
        if (cls) el.classList.add(...cls.split(" ").filter(Boolean));
        el.classList.add("rv");
        el.style.setProperty("--d", `${(cycle ? i % cycle : i) * step}s`);
        rvIO.observe(el);
      });
    };

    tag(".avatar", "zoom", 0);
    tag(".about-card", "from-r", 0);
    tag(".stat", "", 0.06);
    tag(".item", "from-l", 0.05);
    tag(".dcard", "", 0.045, 3);
    tag(".award-media", "from-l", 0);
    tag(".award-info", "from-r", 0.05);
    tag("#contact .contact-box", "zoom", 0);

    document.querySelectorAll<HTMLElement>(".dcard").forEach((el, i) => {
      el.classList.add(i % 3 === 0 ? "from-l" : i % 3 === 2 ? "from-r" : "zoom");
    });

    document.querySelectorAll<HTMLElement>(".ecard").forEach((el, i) => {
      el.classList.add("rv", i ? "from-r" : "from-l");
      el.style.setProperty("--d", `${i * 0.06}s`);
      rvIO.observe(el);
    });

    return () => {
      io.disconnect();
      skillIO.disconnect();
      cio.disconnect();
      spy.disconnect();
      rvIO.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        navHidden={navHidden}
        scrolled={scrolled}
        progressRef={progressRef}
        isLight={isLight}
        onToggleTheme={toggleTheme}
        onOpenHire={() => setHireOpen(true)}
      />

      <main>
        <Hero onOpenHire={() => setHireOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Awards onOpenCert={() => setCertOpen(true)} />
        <Domains />
        <Contact
          showTop={showTop}
          topRingRef={topRingRef}
          onOpenHire={() => setHireOpen(true)}
        />
      </main>

      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
      <CertModal open={certOpen} onClose={() => setCertOpen(false)} />
    </>
  );
}
