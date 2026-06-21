import Image from "next/image";
import Link from "next/link";

export default function CustomOrderBanner() {
  return (
    <section style={{ padding: "5rem 1.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          borderRadius: "28px", overflow: "hidden", position: "relative",
          display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "480px"
        }} className="custom-banner-grid">
          {/* Left image */}
          <div style={{ position: "relative", minHeight: "380px" }}>
            <Image
              src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=700&q=85"
              alt="Custom gift basket"
              fill
              style={{ objectFit: "cover" }}
              unoptimized
            />
          </div>

          {/* Right content */}
          <div style={{
            background: "linear-gradient(135deg, #1a0a0a 0%, #3d0a1a 100%)",
            padding: "3.5rem 3rem",
            display: "flex", flexDirection: "column", justifyContent: "center"
          }}>
            <span style={{
              display: "inline-block",
              background: "rgba(232,72,106,0.25)", border: "1px solid rgba(232,72,106,0.5)",
              color: "#ff8fa3", padding: "0.4rem 1rem", borderRadius: "50px",
              fontSize: "0.8rem", fontWeight: "700", marginBottom: "1.5rem",
              width: "fit-content"
            }}>
              ✨ Custom Order Service
            </span>

            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(1.8rem, 2.8vw, 2.8rem)",
              fontWeight: "700", color: "white", lineHeight: "1.2", marginBottom: "1.2rem"
            }}>
              Apni Marzi Ka<br />
              <span style={{ color: "#ff6b8a" }}>Gift Banwaein</span> 🎁
            </h2>

            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "2rem" }}>
              Name likha basket, photo wala mug, custom hamper — jo bhi aap sochen, hum banayenge. Wedding, birthday, corporate — sab kuch!
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", marginBottom: "2rem" }}>
              {[
                { icon: "📝", t: "Apna idea share karein" },
                { icon: "🎨", t: "Hum design karenge" },
                { icon: "🚚", t: "Doorstep delivery" },
              ].map(s => (
                <div key={s.t} style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                  <span style={{
                    width: "36px", height: "36px", background: "rgba(232,72,106,0.2)",
                    borderRadius: "50%", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: "1rem", flexShrink: 0
                  }}>{s.icon}</span>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem" }}>{s.t}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
              <Link href="/custom-gifts" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)",
                color: "white", padding: "0.85rem 2rem", borderRadius: "50px",
                fontWeight: "700", textDecoration: "none", fontSize: "0.92rem",
                boxShadow: "0 6px 20px rgba(232,72,106,0.4)", display: "inline-block"
              }}>
                🎁 Start Custom Order
              </Link>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                background: "rgba(255,255,255,0.1)", color: "white",
                padding: "0.85rem 2rem", borderRadius: "50px",
                fontWeight: "600", textDecoration: "none", fontSize: "0.92rem",
                border: "2px solid rgba(255,255,255,0.25)", display: "inline-block"
              }}>
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .custom-banner-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
