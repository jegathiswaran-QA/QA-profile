import { EXPERIENCE } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="reveal">
      <h3 className="title">Experience</h3>
      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <div key={item.role} className="item">
            <span>{item.period}</span>
            <h4>{item.role}</h4>
            <p className="sub">{item.stack}</p>
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
