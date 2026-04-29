// Hero.jsx — full-bleed hero with real ChampU cover photo
function Hero() {
  return (
    <section style={{
      position: "relative",
      minHeight: 720,
      backgroundImage:
        "linear-gradient(180deg, rgba(11,11,12,0.4) 0%, rgba(11,11,12,0.55) 50%, rgba(11,11,12,0.95) 100%), " +
        "url(../../assets/photo-champu-cover.webp)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "#fff",
      overflow: "hidden",
      display: "flex", alignItems: "center",
    }}>
      <div style={{
        position: "relative",
        maxWidth: 1280, margin: "0 auto",
        padding: "120px 32px 80px",
        width: "100%",
      }}>
        <span style={{ display: "inline-block", width: 56, height: 4, background: "#E10600", marginBottom: 18 }} />
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "#E10600", margin: "0 0 18px" }}>
          Champions Habits · Online Courses
        </p>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900, fontStyle: "italic",
          fontSize: "clamp(56px, 8vw, 116px)", lineHeight: 0.92,
          letterSpacing: "-0.01em", textTransform: "uppercase",
          margin: 0, maxWidth: 1100,
          textShadow: "0 4px 24px rgba(0,0,0,0.5)",
        }}>
          Ride safer<br/>on the street.<br/>
          <span style={{ color: "#E10600" }}>Faster on the track.</span>
        </h1>
        <p style={{ marginTop: 26, maxWidth: 560, fontSize: 19, lineHeight: 1.55, color: "rgba(255,255,255,0.88)", textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
          Build your confidence and maximize fun. Learn the proven techniques of the best riders in the world — applied to any bike, on any road.
        </p>
        <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a href="#price" className="btn-ycrs btn-ycrs--primary">Get Started</a>
          <a href="#" className="btn-ycrs btn-ycrs--outline-on-dark">Watch Preview ›</a>
        </div>
        <div style={{ marginTop: 80, display: "flex", gap: 64, flexWrap: "wrap", borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: 28 }}>
          {[["30K+", "Students"], ["60+", "Videos"], ["10+", "Instructors"], ["5.0 ★", "Rating"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic", fontSize: 56, lineHeight: 1, color: "#fff" }}>{n}</div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
