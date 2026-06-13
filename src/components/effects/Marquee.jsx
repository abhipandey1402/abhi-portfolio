/* tech ribbon */
export default function Marquee() {
  const items = [
    "Agentic AI", "Healthcare", "Multi-Agent Systems", "Clinical Automation",
    "LLM Orchestration", "Scalable Backends", "MERN", "Cloud Native",
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mono">
        {row.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}<i className="marquee-sep">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
