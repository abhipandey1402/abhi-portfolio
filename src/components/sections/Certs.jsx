import SectionHead from "./SectionHead.jsx";
import { CERTS } from "../../data/portfolio.js";

export default function Certs() {
  return (
    <section className="section section-tight" id="certs" data-screen-label="Certifications">
      <div className="wrap">
        <SectionHead index="05" kicker="Verified // Credentials" title="Open-source" accentWord="& certs" />
        <div className="certs-grid">
          {CERTS.map((c, i) => (
            <a
              className={"cert glass hud-corners reveal d" + (i + 1)}
              href={c.href}
              target="_blank"
              rel="noopener"
              key={i}
            >
              <div className="cert-top mono">
                <span className="cert-badge">✦ CREDENTIAL</span>
                <span>{c.date}</span>
              </div>
              <h3 className="cert-title">{c.title}</h3>
              <div className="cert-issuer mono">{c.issuer}</div>
              <p className="cert-note">{c.note}</p>
              <span className="cert-verify mono">VERIFY ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
