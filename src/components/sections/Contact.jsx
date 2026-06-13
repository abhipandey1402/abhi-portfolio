import { PROFILE } from "../../data/portfolio.js";

export default function Contact() {
  const L = PROFILE.links;
  return (
    <section className="section contact" id="contact" data-screen-label="Contact">
      <div className="wrap">
        <div className="contact-panel glass hud-corners reveal">
          <div className="contact-grid-bg" />
          <div className="eyebrow reveal d1"><span className="dot-live" /> CHANNEL OPEN</div>
          <h2 className="contact-title reveal d2">
            Let's build <span className="accent2">intelligent care.</span>
          </h2>
          <p className="contact-sub reveal d3">
            Open to agentic AI and healthcare engineering work. Drop a signal — I respond fast.
          </p>
          <div className="contact-actions reveal d4">
            <a className="btn btn-primary" href={"mailto:" + PROFILE.email}>✦ {PROFILE.email}</a>
            <a className="btn" href={PROFILE.links.resume} target="_blank" rel="noopener">↓ Download Resume</a>
          </div>
          <div className="contact-links reveal d5">
            <a href={L.github} target="_blank" rel="noopener"><span className="cl-k mono">GITHUB</span><span className="cl-v">/abhipandey1402</span></a>
            <a href={L.linkedin} target="_blank" rel="noopener"><span className="cl-k mono">LINKEDIN</span><span className="cl-v">/abhipandey1402</span></a>
            <a href={L.clinizy} target="_blank" rel="noopener"><span className="cl-k mono">CLINIZY</span><span className="cl-v">clinizy.in</span></a>
            <a href={L.prepforge} target="_blank" rel="noopener"><span className="cl-k mono">PREPFORGE</span><span className="cl-v">prepforge.space</span></a>
            <a href={"tel:" + PROFILE.phone.replace(/\s/g, "")}><span className="cl-k mono">PHONE</span><span className="cl-v">{PROFILE.phone}</span></a>
          </div>
        </div>
        <footer className="footer">
          <div className="footer-sig">
            <span className="footer-mark">◈</span>
            <span>Designed &amp; engineered by <strong>Abhi Pandey</strong></span>
          </div>
          <div className="footer-meta mono">
            <span>© 2026 · Crafted with intent</span>
            <span className="footer-divider" />
            <a href="#top" className="footer-top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
