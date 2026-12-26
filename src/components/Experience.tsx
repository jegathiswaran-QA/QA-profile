import { EXPERIENCE } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

export function Experience() {
  return (
    <section id="experience" className="reveal">
      <SectionHead
        index="03"
        eyebrow="Career"
        title="Experience"
        subtitle="3+ years shipping reliable web, mobile, and cross-platform releases."
      />

      <div className="timeline">
        {EXPERIENCE.map((item, idx) => {
          const stackTags = item.stack.split(" · ");
          const [roleTitle, company] = item.role.split(" · ");
          return (
            <div
              key={item.role}
              className={`item${idx === 0 ? " item-latest" : ""}`}
            >
              <article className="exp-card" data-spotlight>
                <div className="exp-top">
                  <div className="exp-role-group">
                    <h4>{roleTitle}</h4>
                    {company ? <p className="exp-company">{company}</p> : null}
                  </div>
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
