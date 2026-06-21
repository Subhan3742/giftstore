"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section style={{ position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <div className="hero-section" style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <Image
          src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1600&q=85"
          alt="Beautiful gift basket"
          fill priority unoptimized
          style={{ objectFit: "cover", objectPosition: "center 40%", opacity: 0.42 }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(160deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.25) 100%)"
        }} />

        <div className="hero-content-wrap" style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
          {/* Badge */}
          <div className="hero-badge" style={{
            display: "inline-flex", alignItems: "center", gap: "0.4rem",
            background: "rgba(232,72,106,0.88)", borderRadius: "50px",
            padding: "0.4rem 1rem", marginBottom: "1.4rem",
            color: "white", fontWeight: "700", letterSpacing: "0.3px",
            boxShadow: "0 4px 14px rgba(232,72,106,0.45)",
          }}>
            ✨ Pakistan&apos;s Premium Gift Shop
          </div>

          <h1 className="hero-h1" style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: "700", color: "white", lineHeight: "1.12",
            marginBottom: "1.2rem",
            textShadow: "0 2px 20px rgba(0,0,0,0.35)",
          }}>
            Har Khushi Ka<br />
            <span style={{ color: "#ff6b8a" }}>Perfect Gift</span> 🌹
          </h1>

          <p className="hero-p" style={{
            color: "rgba(255,255,255,0.82)", lineHeight: "1.75",
            marginBottom: "2rem",
          }}>
            Handcrafted gift baskets, fresh roses, premium chocolates &amp; custom gifts. Same-day delivery across Pakistan 🇵🇰
          </p>

          <div className="hero-btns" style={{ display: "flex", gap: "0.8rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            <Link href="/order" style={{
              background: "linear-gradient(135deg, #e8486a, #c0354f)",
              color: "white", padding: "0.9rem 2rem", borderRadius: "50px",
              fontWeight: "700", fontSize: "0.95rem", textDecoration: "none",
              boxShadow: "0 8px 28px rgba(232,72,106,0.55)", display: "inline-block",
            }}>🎁 Order Now</Link>
            <Link href="/custom-gifts" style={{
              background: "rgba(255,255,255,0.13)", backdropFilter: "blur(10px)",
              color: "white", padding: "0.9rem 2rem", borderRadius: "50px",
              fontWeight: "600", fontSize: "0.95rem", textDecoration: "none",
              border: "2px solid rgba(255,255,255,0.35)", display: "inline-block",
            }}>✨ Custom Gift</Link>
          </div>

          {/* Stats */}
          <div className="hero-stats" style={{ display: "flex", flexWrap: "wrap" }}>
            {[
              { n: "5000+", l: "Happy Customers" },
              { n: "200+",  l: "Gift Options" },
              { n: "4.9★",  l: "Rating" },
            ].map(s => (
              <div key={s.l} style={{ paddingRight: "1.5rem", marginRight: "1.5rem" }}>
                <div style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.8rem", fontWeight: "700", color: "#ff6b8a", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.65)", marginTop: "0.15rem" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strip */}
      <div className="hero-strip" style={{
        background: "linear-gradient(135deg, #e8486a, #c0354f)",
        display: "flex", justifyContent: "center", flexWrap: "wrap",
        overflowX: "auto",
      }}>
        {["🚚 Same Day Delivery", "🎀 Custom Packaging", "💯 100% Fresh", "📞 24/7 Support"].map(t => (
          <span key={t} className="hero-strip-item" style={{ color: "white", fontWeight: "600", flexShrink: 0 }}>{t}</span>
        ))}
      </div>
    </section>
  );
}
