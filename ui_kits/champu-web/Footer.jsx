// Footer.jsx — uses real YCRS lockup
function Footer() {
  return (
    <footer style={{ background: "#0B0B0C", color: "#fff", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 32px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48 }}>
          <div>
            <div style={{ background: "#fff", borderRadius: 8, padding: 16, display: "inline-block", marginBottom: 18 }}>
              <img src="../../assets/logo-ycrs-lockup.jpg" alt="Yamaha Champions Riding School" style={{ width: 200, display: "block" }} />
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, maxWidth: 340 }}>
              Yamaha Champions Riding School. Making riders safer, faster since 2008.
            </p>
            <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
              {["Facebook", "Instagram", "YouTube", "X", "LinkedIn"].map((s) => (
                <a key={s} href="#" style={{
                  width: 36, height: 36, borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", textDecoration: "none", fontSize: 11, fontWeight: 700,
                }} title={s}>{s[0]}</a>
              ))}
            </div>
          </div>
          {[
            ["Programs", ["ChampSchool", "ChampStreet", "ChampPrecision", "ChampGrad", "ChampTour", "Private Lessons"]],
            ["Champ U", ["Core Curriculum", "Track Day", "New Rider", "Traffic Survival", "ChampBody", "All-Courses Bundle"]],
            ["Company", ["About", "Staff", "Tracks", "Resources", "Contact", "FAQ"]],
          ].map(([h, items]) => (
            <div key={h}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#E10600", marginBottom: 14 }}>{h}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                {items.map((i) => (
                  <li key={i}><a href="#" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none", fontSize: 14 }}>{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 56, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>© 2014 – 2026 Champions Riding School, LLC</span>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
