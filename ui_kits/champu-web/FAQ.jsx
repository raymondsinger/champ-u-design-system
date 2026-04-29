// FAQ.jsx — accordion of question/answer rows
const { useState: useStateFAQ } = React;
function FAQItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useStateFAQ(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid #E5E5E7" }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        width: "100%", textAlign: "left", padding: "20px 0",
        background: "transparent", border: "none", cursor: "pointer",
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16,
      }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#0B0B0C", lineHeight: 1.4 }}>{q}</span>
        <span style={{
          width: 28, height: 28, borderRadius: 999, background: open ? "#E10600" : "#0B0B0C", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          transform: open ? "rotate(45deg)" : "rotate(0)", transition: "all 200ms",
          fontSize: 18, fontWeight: 300, lineHeight: 1,
        }}>+</span>
      </button>
      {open && (
        <div style={{ padding: "0 0 20px", fontSize: 15, lineHeight: 1.65, color: "#3A3A3D", maxWidth: 760 }}>
          {a}
        </div>
      )}
    </div>
  );
}
function FAQ({ items }) {
  return (
    <div>
      {items.map((it, i) => <FAQItem key={i} {...it} defaultOpen={i === 0} />)}
    </div>
  );
}
window.FAQ = FAQ;
window.FAQItem = FAQItem;
