import SectionHead from "./SectionHead.jsx";
import Glyph from "./Glyph.jsx";
import { PRODUCTS } from "../../data/portfolio.js";

export default function Products() {
  return (
    <section className="section" id="products" data-screen-label="Products">
      <div className="wrap">
        <SectionHead index="03" kicker="Deployed // Systems" title="Flagship" accentWord="builds" />
        <div className="products">
          {PRODUCTS.map((p, i) => (
            <article
              className={"product glass hud-corners reveal d" + Math.min(i + 1, 3)}
              key={p.id}
              style={{ "--accent": p.accent }}
            >
              <div className="product-glow" />
              <div className="product-head">
                <div className="product-glyph" style={{ color: p.accent }}>
                  <Glyph type={p.glyph} color={p.accent} />
                </div>
                <div className="product-titles">
                  <div className="product-kind mono">{p.kind}</div>
                  <h3 className="product-name">{p.name}</h3>
                  <div className="product-tagline">{p.tagline}</div>
                </div>
                <div className="product-index mono">0{i + 1}</div>
              </div>

              <p className="product-desc">{p.description}</p>

              <ul className="product-feats">
                {p.features.map((f, j) => (
                  <li key={j}>
                    <span className="feat-tick" style={{ color: p.accent }}>▸</span> {f}
                  </li>
                ))}
              </ul>

              <div className="product-foot">
                <div className="product-stack">
                  {p.stack.map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                </div>
                <div className="product-links mono">
                  <a href={p.href} target="_blank" rel="noopener" className="product-link">
                    ↗ {p.hrefLabel}
                  </a>
                  {p.repo && (
                    <a href={"https://" + p.repo} target="_blank" rel="noopener" className="product-repo">
                      {p.repo}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
