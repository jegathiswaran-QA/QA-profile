import type { CSSProperties } from "react";
import { Bot, Calendar, Layers } from "lucide-react";
import { BASE_PATH, PROFILE, STATS, type StatItem } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

const STAT_ICONS: Record<StatItem["id"], typeof Calendar> = {
  years: Calendar,
  domains: Layers,
  ai: Bot,
};

export function About() {
  return (
    <section id="about" className="reveal">
      <SectionHead
        index="01"
        eyebrow="About"
        title="About me"
        subtitle="Quality-focused engineering across mobile, web, and AI-assisted workflows."
      />

      <div className="about">
        <div className="avatar">
          <img
            src={`${BASE_PATH}/profile.jpg`}
            width={681}
            height={1024}
            alt="Jegathiswaran U – QA Engineer"
          />
        </div>

        <div className="about-body">
          <div className="about-card" data-spotlight>
            <div className="about-card-head">
              <span className="about-kicker">Profile Summary</span>
              <span className="about-focus">Manual · Mobile · AI QA</span>
            </div>
            <p>{PROFILE.about}</p>
          </div>

          <div className="stats">
            {STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id];
              return (
                <div
                  key={stat.id}
                  className="stat"
                  data-spotlight
                  style={{ "--c": stat.colorDark } as CSSProperties}
                >
                  <div className="stat-top">
                    <div className="sico">
                      <Icon />
                    </div>
                    <b>
                      {stat.count !== undefined ? (
                        <>
                          <i data-count={stat.count}>0</i>
                          {stat.suffix ?? ""}
                        </>
                      ) : (
                        stat.staticValue
                      )}
                    </b>
                  </div>
                  <span className="stat-label">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
