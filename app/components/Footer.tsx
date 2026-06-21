"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #1a0a0a 0%, #0d0505 100%)",
      color: "#f5d9de",
      padding: "3.5rem 1.5rem 2rem",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.9rem" }}>
              <span style={{ fontSize: "1.8rem" }}>🌹</span>
              <span style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "1.4rem", fontWeight: "700",
                background: "linear-gradient(135deg, #e8486a, #c9a96e)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>BloomGifts</span>
            </div>
            <p style={{ fontSize: "0.82rem", lineHeight: "1.7", color: "#c9a0a8", marginBottom: "1rem" }}>
              Har khushi ko khas banao. Premium roses, chocolates & custom gifts.
            </p>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              {["📘", "📷", "🐦"].map((icon, i) => (
                <a key={i} href="#" style={{
                  width: "34px", height: "34px",
                  background: "rgba(232,72,106,0.15)", borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.85rem", textDecoration: "none"
                }}>{icon}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1rem", color: "#e8486a", marginBottom: "0.9rem", fontWeight: "600" }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { label: "Home", href: "/" },
                { label: "Rose Bouquets", href: "/roses" },
                { label: "Chocolate Boxes", href: "/chocolates" },
                { label: "Custom Gifts", href: "/custom-gifts" },
                { label: "About Us", href: "/about" },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} style={{ color: "#c9a0a8", textDecoration: "none", fontSize: "0.83rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ color: "#e8486a", fontSize: "0.7rem" }}>›</span> {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1rem", color: "#e8486a", marginBottom: "0.9rem", fontWeight: "600" }}>
              Categories
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["💐 Wedding Gifts", "🎂 Birthday Gifts", "💑 Valentine Gifts", "🎓 Graduation Gifts", "💼 Corporate Gifts"].map(item => (
                <li key={item}>
                  <a href="#" style={{ color: "#c9a0a8", textDecoration: "none", fontSize: "0.83rem" }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1rem", color: "#e8486a", marginBottom: "0.9rem", fontWeight: "600" }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                { icon: "📍", text: "Lahore, Pakistan" },
                { icon: "📞", text: "+92 300 1234567" },
                { icon: "✉️", text: "hello@bloomgifts.pk" },
                { icon: "⏰", text: "Mon–Sat: 9am – 9pm" },
              ].map(item => (
                <div key={item.icon} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "0.9rem" }}>{item.icon}</span>
                  <span style={{ color: "#c9a0a8", fontSize: "0.82rem" }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: "1rem", padding: "0.6rem 0.9rem",
              background: "rgba(232,72,106,0.1)", borderRadius: "8px",
              border: "1px solid rgba(232,72,106,0.2)"
            }}>
              <p style={{ fontSize: "0.75rem", color: "#e8486a", fontWeight: "600" }}>
                🚚 Same-Day Delivery Available!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom" style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "1.3rem",
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: "0.8rem"
        }}>
          <p style={{ color: "#5a3540", fontSize: "0.78rem" }}>
            © 2025 BloomGifts. Made with 🌹 in Pakistan
          </p>
          <div className="footer-links" style={{ display: "flex", gap: "1.2rem" }}>
            {["Privacy Policy", "Terms", "Refunds"].map(item => (
              <a key={item} href="#" style={{ color: "#5a3540", textDecoration: "none", fontSize: "0.75rem" }}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
