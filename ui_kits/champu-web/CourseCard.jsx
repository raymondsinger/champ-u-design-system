// CourseCard.jsx — portrait photo card with real photography
const { useState: useStateCC } = React;
function CourseCard({ eyebrow, title, desc, price, photo, cta = "Enroll Now" }) {
  const [hover, setHover] = useStateCC(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: "#1A1A1B",
        borderRadius: 12, overflow: "hidden",
        boxShadow: hover ? "0 20px 48px rgba(0,0,0,0.55)" : "0 6px 16px rgba(0,0,0,0.35)",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        transition: "all 220ms cubic-bezier(0.4,0,0.2,1)",
        display: "flex", flexDirection: "column",
      }}>
      <div style={{
        aspectRatio: "4 / 5",
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.92) 100%), url(${photo})`,
        backgroundSize: "cover", backgroundPosition: "center",
        position: "relative",
      }}>
        <div style={{ position: "absolute", left: 18, bottom: 18, right: 18 }}>
          {eyebrow && <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#E10600", marginBottom: 8 }}>{eyebrow}</div>}
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic", fontSize: 42, lineHeight: 0.95, color: "#fff", textTransform: "uppercase" }}>{title}</div>
        </div>
      </div>
      <div style={{ padding: "18px 20px 22px", display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "rgba(255,255,255,0.72)" }}>{desc}</p>
        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic", fontSize: 28, color: "#fff" }}>{price}</span>
          <a href="#" className="btn-ycrs btn-ycrs--primary" style={{ padding: "10px 18px", fontSize: 12 }}>{cta}</a>
        </div>
      </div>
    </div>
  );
}
window.CourseCard = CourseCard;
