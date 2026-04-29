// Header.jsx — sticky top nav using real CHAMP wordmark
const { useState, useEffect } = React;

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = ["ChampSchool", "Champ U", "Bike Sales", "Swag", "Resources", "Contact"];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(11,11,12,0.88)" : "rgba(11,11,12,1)",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      transition: "all 200ms cubic-bezier(0.4,0,0.2,1)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: scrolled ? "12px 32px" : "20px 32px",
        display: "flex", alignItems: "center", gap: 32,
        transition: "padding 200ms cubic-bezier(0.4,0,0.2,1)",
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center", textDecoration: "none", gap: 14 }}>
          <img src="../../assets/logo-champ-mark.png?v=2" alt="CHAMP" style={{ height: scrolled ? 28 : 38, width: scrolled ? 46 : 63, display: "block", transition: "all 200ms" }} />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontStyle: "italic", color: "#fff", fontSize: scrolled ? 22 : 28, letterSpacing: "0.02em", transition: "font-size 200ms" }}>SCHOOL</span>
        </a>
        <nav style={{ display: "flex", gap: 28, marginLeft: "auto" }}>
          {items.map((label) => (
            <a key={label} href="#" style={{
              color: "#fff", textDecoration: "none",
              fontSize: 13, fontWeight: 700, letterSpacing: "0.08em",
              textTransform: "uppercase", paddingBottom: 4,
              borderBottom: "2px solid transparent",
              transition: "all 200ms",
            }} onMouseEnter={(e) => { e.currentTarget.style.color = "#E10600"; e.currentTarget.style.borderBottomColor = "#E10600"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderBottomColor = "transparent"; }}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#" className="btn-ycrs btn-ycrs--primary" style={{ padding: "10px 22px", fontSize: 12 }}>Get Started</a>
      </div>
    </header>
  );
}
window.Header = Header;
