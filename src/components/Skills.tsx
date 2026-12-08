import type { CSSProperties } from "react";
import { Bot, CheckSquare, Code2, PenLine, Wrench } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { SectionHead } from "./SectionHead";

const SKILL_ICONS: Record<SkillGroup["id"], typeof CheckSquare> = {
  manual: CheckSquare,
  automation: Bot,
  process: PenLine,
  tools: Wrench,
  dev: Code2,
};

const BENTO_SPANS: Record<SkillGroup["id"], string> = {
  manual: "span-6",
  automation: "span-6",
  process: "span-4",
  tools: "span-3",
  dev: "span-5",
};

export function Skills() {
  return (
    <section id="skills" className="reveal">
      <SectionHead
        index="02"
        eyebrow="Capabilities"
        title="Skills & Tooling"
        subtitle="Manual precision, AI-assisted automation, and custom QA utilities."
      />

      <div className="sgrid">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = SKILL_ICONS[group.id];
          return (
            <div
              key={group.id}
              className={`sgroup shown open ${group.colorClass} ${BENTO_SPANS[group.id]}`}
              data-spotlight
              style={{ "--i": idx } as CSSProperties}
            >
              <div className="shead">
                <span className="snum">
                  <Icon />
                </span>
                <h4>{group.title}</h4>
                <span className="scount">{group.chips.length}</span>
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
