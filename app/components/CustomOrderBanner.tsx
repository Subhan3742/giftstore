import Image from "next/image";
import Link from "next/link";

export default function CustomOrderBanner() {
  return (
    <section className="section-pad" style={{ background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="custom-banner-grid" style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.12)" }}>
          {/* Image */}
          <div className="custom-banner-img" style={{ position: "relative" }}>
            <Image
              src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=700&q=85"
              alt="Custom gift basket" fill style={{ objectFit: "cover" }} unoptimized
            />
          </div>

          {/* Content */}
          <div className="custom-banner-content" style={{
            background: "linear-gradient(145deg, #1a0a0a 0%, #3d0a1a 100%)",
            padding: "3rem 2.5rem",
            display: "flex", flexDirection: "column", justifyContent: "center",
          }}>
            <span style={{
              display: "inline-block",
              background: "rgba(232,72,106,0.22)", border: "1px solid rgba(232,72,106,0.45)",
              color: "#ff8fa3", padding: "0.35rem 0.9rem", borderRadius: "50px",
              fontSize: "0.76rem", fontWeight: "700", marginBottom: "1.3rem", width: "fit-content"
            }}>✨ Custom Order Service</span>

            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(1.7rem, 3vw, 2.8rem)",
              fontWeight: "700", color: "white", lineHeight: "1.2", marginBottom: "1rem"
            }}>
              Apni Marzi Ka<br />
              <span style={{ color: "#ff6b8a" }}>Gift Banwaein</span> 🎁
            </h2>

            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "0.9rem", lineHeight: "1.75", marginBottom: "1.5rem" }}>
              Name likha basket, photo wala mug, custom hamper — jo bhi sochen, hum banayenge. Wedding, birthday, corporate — sab possible hai!
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.8rem" }}>
              {[
                { icon: "📝", t: "Apna idea share karein" },
                { icon: "🎨", t: "Hum design karenge" },
                { icon: "🚚", t: "Doorstep delivery" },
              ].map(s => (
                <div key={s.t} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{
                    width: "32px", height: "32px", background: "rgba(232,72,106,0.18)",
                    borderRadius: "50%", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: "0.9rem", flexShrink: 0
                  }}>{s.icon}</span>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.88rem" }}>{s.t}</span>
                </div>
              ))}
            </div>

            <div className="custom-banner-btns" style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>
              <Link href="/custom-gifts" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)",
                color: "white", padding: "0.82rem 1.8rem", borderRadius: "50px",
                fontWeight: "700", textDecoration: "none", fontSize: "0.88rem",
                boxShadow: "0 6px 18px rgba(232,72,106,0.4)", display: "inline-block"
              }}>🎁 Start Custom Order</Link>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                background: "rgba(255,255,255,0.08)", color: "white",
                padding: "0.82rem 1.8rem", borderRadius: "50px",
                fontWeight: "600", textDecoration: "none", fontSize: "0.88rem",
                border: "2px solid rgba(255,255,255,0.22)", display: "inline-block"
              }}>💬 WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
