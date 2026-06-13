export default function SectionHead({ index, kicker, title, accentWord }) {
  return (
    <div className="sec-head reveal">
      <span className="mono sec-index">{index}</span>
      <div>
        <div className="eyebrow" data-scramble>{kicker}</div>
        <h2 className="section-title">
          {title} <span className="accent">{accentWord}</span>
        </h2>
      </div>
    </div>
  );
}
