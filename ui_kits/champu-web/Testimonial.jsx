// Testimonial.jsx
function Testimonial({ quote, name, source }) {
  return (
    <figure style={{ margin: 0, padding: "24px 28px", borderLeft: "4px solid #E10600", background: "rgba(255,255,255,0.04)", borderRadius: "0 10px 10px 0" }}>
      <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: "#fff", fontStyle: "italic" }}>
        “{quote}”
      </blockquote>
      <figcaption style={{ marginTop: 14, display: "flex", gap: 8, alignItems: "baseline" }}>
        <span style={{ fontWeight: 700, fontSize: 14, color: "#fff" }}>{name}</span>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>{source}</span>
      </figcaption>
    </figure>
  );
}
window.Testimonial = Testimonial;
