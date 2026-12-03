import type { CSSProperties } from "react";
import { Bot, CheckSquare, Code2, PenLine, Wrench } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

const SKILL_ICONS: Record<SkillGroup["id"], typeof CheckSquare> = {
  manual: CheckSquare,
  automation: Bot,
  process: PenLine,
  tools: Wrench,
  dev: Code2,
};

export function Skills() {
  return (
    <section id="skills" className="reveal">
      <h3 className="title">Skills</h3>
      <div className="sgrid">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = SKILL_ICONS[group.id];
          return (
            <div
              key={group.id}
              className={`sgroup ${group.colorClass}`}
              style={{ "--i": idx } as CSSProperties}
            >
              <div className="shead">
                <span className="snum">
                  <Icon />
                </span>
                <h4>{group.title}</h4>
              </div>
              <div className="chips">
                {group.chips.map((chip, k) => (
                  <span key={chip} style={{ "--k": k } as CSSProperties}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
