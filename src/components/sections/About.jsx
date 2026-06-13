import SectionHead from "./SectionHead.jsx";
import StatValue from "../effects/StatValue.jsx";
import { ABOUT_STATS, EDUCATION } from "../../data/portfolio.js";

export default function About() {
  return (
    <section className="section" id="about" data-screen-label="About">
      <div className="wrap">
        <SectionHead index="01" kicker="Profile // Operator" title="Decoding" accentWord="the engineer" />
        <div className="about-grid">
          <div className="about-lead reveal d1">
            <p>
              I'm an engineer who lives where <strong>agentic AI</strong> meets <strong>healthcare</strong>.
              My day-to-day is building systems that listen to a clinical conversation and turn it into
              structured care — transcription into SOAP notes, prescriptions, and referrals — without a
              human stitching it together by hand.
            </p>
            <p>
              I lead <strong>Aperio</strong> at Cloud Security Web and built <strong>Clinizy</strong>, a full
              hospital management system running real clinics on India's ABDM health network. Across three years
              I've shipped AI recruitment platforms, insurance automation, and multi-agent developer tools — but
              healthcare is the mission.
            </p>
            <p className="about-mono mono">
              &gt; focus: <span className="hl">multi-agent LLM systems</span> · <span className="hl">clinical workflow automation</span> · <span className="hl">scalable backends</span>
            </p>
          </div>
          <div className="about-stats reveal d2">
            {ABOUT_STATS.map((s, i) => (
              <div className="stat glass hud-corners" key={i}>
                <div className="stat-value"><StatValue raw={s.value} /></div>
                <div className="stat-label mono">{s.label}</div>
              </div>
            ))}
            <div className="stat-edu glass hud-corners">
              <div className="eyebrow" style={{ marginBottom: 12 }}>Education</div>
              {EDUCATION.map((e, i) => (
                <div className="edu-row" key={i}>
                  <div>
                    <div className="edu-degree">{e.degree}</div>
                    <div className="edu-school mono">{e.school}</div>
                  </div>
                  <div className="edu-period mono">{e.period}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
