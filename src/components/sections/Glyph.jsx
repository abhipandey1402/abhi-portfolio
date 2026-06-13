export default function Glyph({ type, color }) {
  const c = color || "currentColor";
  if (type === "clinic")
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.4">
        <rect x="9" y="14" width="30" height="27" rx="2" />
        <path d="M9 14l15-8 15 8" />
        <path d="M24 20v10M19 25h10" strokeWidth="2" />
        <path d="M15 41v-6h6v6M27 41v-6h6v6" />
      </svg>
    );
  if (type === "agent")
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.4">
        <circle cx="24" cy="24" r="6" />
        <circle cx="9" cy="12" r="3.2" /><circle cx="39" cy="12" r="3.2" />
        <circle cx="9" cy="36" r="3.2" /><circle cx="39" cy="36" r="3.2" />
        <path d="M19.5 20.5L11.5 14M28.5 20.5l8-6.5M19.5 27.5l-8 6.5M28.5 27.5l8 6.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke={c} strokeWidth="1.4">
      <path d="M8 40V8M8 40h32" />
      <path d="M12 32l8-9 6 5 10-13" strokeWidth="2" />
      <circle cx="12" cy="32" r="1.8" fill={c} stroke="none" />
      <circle cx="20" cy="23" r="1.8" fill={c} stroke="none" />
      <circle cx="26" cy="28" r="1.8" fill={c} stroke="none" />
      <circle cx="36" cy="15" r="1.8" fill={c} stroke="none" />
    </svg>
  );
}
