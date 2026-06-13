import SectionHead from "./SectionHead.jsx";
import { SKILLS } from "../../data/portfolio.js";

export default function Skills() {
  return (
    <section className="section" id="skills" data-screen-label="Skills">
      <div className="wrap">
        <SectionHead index="04" kicker="Capability // Matrix" title="Tech" accentWord="stack" />
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <div className={"skill-card glass hud-corners reveal d" + Math.min(i + 1, 5)} key={s.group}>
              <div className="skill-head mono">
                <span className="skill-num">0{i + 1}</span>
                {s.group}
              </div>
              <div className="skill-items">
                {s.items.map((it) => (
                  <span className="skill-chip" key={it}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
