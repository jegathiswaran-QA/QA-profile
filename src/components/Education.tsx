import type { CSSProperties } from "react";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, type EducationItem } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

const EDU_ICONS: Record<EducationItem["id"], typeof GraduationCap> = {
  degree: GraduationCap,
  cert: Award,
};

export function Education() {
  return (
    <section id="education" className="reveal">
      <SectionHead
        index="04"
        eyebrow="Credentials"
        title="Education & Certification"
      />

      <div className="edugrid">
        {EDUCATION.map((item) => {
          const Icon = EDU_ICONS[item.id];
          return (
            <article
              key={item.title}
              className="ecard"
              data-spotlight
              style={{ "--c": item.colorDark } as CSSProperties}
              data-year={item.yearWatermark}
            >
              <div className="etop">
                <div className="eico">
                  <Icon />
                </div>
                <span className="ebadge">{item.badge}</span>
              </div>
              <h4>{item.title}</h4>
              <p className="eplace">
                <MapPin />
                {item.place}
              </p>
              <div className="efoot">
                <span className="eyear">
                  <Calendar />
                  {item.period}
                </span>
                <span className="ebar">
                  <i />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
