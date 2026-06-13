import SectionHead from "./SectionHead.jsx";
import { EXPERIENCE } from "../../data/portfolio.js";

export default function Experience() {
  return (
    <section className="section" id="experience" data-screen-label="Experience">
      <div className="wrap">
        <SectionHead index="02" kicker="Career // Telemetry" title="Operational" accentWord="history" />
        <div className="timeline">
          <div className="timeline-spine" />
          {EXPERIENCE.map((job, i) => (
            <div className={"tl-item reveal d" + Math.min(i + 1, 4)} key={job.id}>
              <div className="tl-marker">
                <span className={"tl-dot " + (job.status === "ACTIVE" ? "active" : "")} />
              </div>
              <div className="tl-card glass hud-corners">
                <div className="tl-top">
                  <div>
                    <div className="tl-role">{job.role}</div>
                    <div className="tl-company mono">{job.company}</div>
                  </div>
                  <div className="tl-meta mono">
                    <span className={"tl-status " + (job.status === "ACTIVE" ? "on" : "")}>
                      {job.status === "ACTIVE" ? "● ACTIVE" : "○ ARCHIVED"}
                    </span>
                    <span>{job.period}</span>
                    <span className="tl-place">{job.place}</span>
                  </div>
                </div>
                <div className="tl-domain mono">{job.domain}</div>
                <p className="tl-summary">{job.summary}</p>
                <ul className="tl-points">
                  {job.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
                <div className="tl-stack">
                  {job.stack.map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
