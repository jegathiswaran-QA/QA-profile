import type { CSSProperties } from "react";
import { Bot, Calendar, Layers, MapPin } from "lucide-react";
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
          <span className="avatar-badge">
            <MapPin aria-hidden="true" />
            {PROFILE.location}
          </span>
        </div>

        <div className="about-body">
          <div className="about-card">
            <p>{PROFILE.about}</p>
          </div>

          <div className="stats">
            {STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id];
              return (
                <div
                  key={stat.id}
                  className="stat"
                  style={{ "--c": stat.colorDark } as CSSProperties}
                >
                  <div className="sico">
                    <Icon />
                  </div>
                  <div>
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
                    <span>{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
