import { EXPERIENCE } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

export function Experience() {
  return (
    <section id="experience" className="reveal">
      <SectionHead
        index="03"
        eyebrow="Career"
        title="Experience"
        subtitle="3 years shipping reliable web, mobile, and cross-platform releases."
      />

      <div className="timeline">
        {EXPERIENCE.map((item) => {
          const stackTags = item.stack.split(" · ");
          return (
            <div key={item.role} className="item">
              <article className="exp-card">
                <div className="exp-top">
                  <h4>{item.role}</h4>
                  <span className="exp-period">{item.period}</span>
                </div>
                <div className="exp-tags">
                  {stackTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
