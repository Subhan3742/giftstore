"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section style={{ position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      {/* Full-bleed hero image */}
      <div style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "center" }}>
        <Image
          src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1600&q=85"
          alt="Beautiful gift basket"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center", opacity: 0.45 }}
          unoptimized
        />
        {/* Gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)"
        }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto", padding: "2rem 2rem", width: "100%" }}>
          <div style={{ maxWidth: "600px" }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "rgba(232,72,106,0.9)", borderRadius: "50px",
              padding: "0.45rem 1.2rem", marginBottom: "1.8rem",
              fontSize: "0.82rem", color: "white", fontWeight: "700",
              letterSpacing: "0.5px", boxShadow: "0 4px 15px rgba(232,72,106,0.5)"
            }}>
              ✨ Pakistan&apos;s Premium Gift Shop
            </div>

            <h1 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2.8rem, 5.5vw, 5rem)",
              fontWeight: "700", color: "white", lineHeight: "1.1", marginBottom: "1.5rem",
              textShadow: "0 2px 20px rgba(0,0,0,0.3)"
            }}>
              Har Khushi Ka<br />
              <span style={{ color: "#ff6b8a" }}>Perfect Gift</span> 🌹
            </h1>

            <p style={{
              fontSize: "1.1rem", color: "rgba(255,255,255,0.85)",
              lineHeight: "1.8", marginBottom: "2.5rem", maxWidth: "480px"
            }}>
              Handcrafted gift baskets, fresh roses, premium chocolates & custom gifts.
              Same-day delivery across Pakistan 🇵🇰
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
              <Link href="/order" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)",
                color: "white", padding: "1rem 2.5rem", borderRadius: "50px",
                fontWeight: "700", fontSize: "1rem", textDecoration: "none",
                boxShadow: "0 8px 30px rgba(232,72,106,0.5)", display: "inline-block",
                transition: "transform 0.2s"
              }}>
                🎁 Order Now
              </Link>
              <Link href="/custom-gifts" style={{
                background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)",
                color: "white", padding: "1rem 2.5rem", borderRadius: "50px",
                fontWeight: "600", fontSize: "1rem", textDecoration: "none",
                border: "2px solid rgba(255,255,255,0.4)", display: "inline-block"
              }}>
                ✨ Custom Gift
              </Link>
            </div>

            {/* Trust badges */}
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                { n: "5000+", l: "Happy Customers" },
                { n: "200+", l: "Gift Options" },
                { n: "4.9★", l: "Rating" },
              ].map(s => (
                <div key={s.l}>
                  <div style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "2rem", fontWeight: "700", color: "#ff6b8a"
                  }}>{s.n}</div>
                  <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)", marginTop: "0.1rem" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div style={{
        background: "linear-gradient(135deg, #e8486a, #c0354f)",
        padding: "0.9rem 2rem", display: "flex", justifyContent: "center",
        gap: "3rem", flexWrap: "wrap"
      }}>
        {["🚚 Same Day Delivery", "🎀 Custom Packaging", "💯 100% Fresh Quality", "📞 24/7 Support"].map(t => (
          <span key={t} style={{ color: "white", fontSize: "0.88rem", fontWeight: "600" }}>{t}</span>
        ))}
      </div>
    </section>
  );
}
