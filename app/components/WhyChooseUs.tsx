import Image from "next/image";

const features = [
  { icon: "🚚", title: "Same Day Delivery", desc: "Order before 3pm — same day delivery Lahore mein guaranteed!", color: "#e8486a", bg: "#fff0f3" },
  { icon: "🌹", title: "Fresh Quality", desc: "100% fresh roses aur original imported chocolates — quality guaranteed.", color: "#c9a96e", bg: "#fdf8ee" },
  { icon: "🎨", title: "Custom Packaging", desc: "Ribbon, card, box sab customize karein apni marzi se.", color: "#9c27b0", bg: "#f9f0ff" },
  { icon: "💰", title: "Best Prices", desc: "Premium quality, market ki best prices. Regular customers ko extra discount.", color: "#2196f3", bg: "#f0f8ff" },
  { icon: "⭐", title: "5000+ Happy Clients", desc: "Hazaaron khushiyan deliver ki hain. Reviews dekh lein!", color: "#f59e0b", bg: "#fffbf0" },
  { icon: "📞", title: "24/7 Support", desc: "Koi bhi sawaal — WhatsApp ya call pe hamesha available.", color: "#4caf50", bg: "#f0fff4" },
];

export default function WhyChooseUs() {
  return (
    <section style={{ padding: "5rem 1.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Top: image + text side by side */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "4rem", alignItems: "center", marginBottom: "4rem"
        }} className="why-grid">
          <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", height: "420px" }}>
            <Image
              src="https://images.unsplash.com/photo-1512909006721-3d6018887383?w=700&q=85"
              alt="Gift hamper arrangement"
              fill
              style={{ objectFit: "cover" }}
              unoptimized
            />
            {/* Overlay card */}
            <div style={{
              position: "absolute", bottom: "1.5rem", left: "1.5rem",
              background: "white", borderRadius: "16px",
              padding: "1rem 1.5rem",
              boxShadow: "0 8px 30px rgba(0,0,0,0.2)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <span style={{ fontSize: "2rem" }}>⭐</span>
                <div>
                  <div style={{ fontWeight: "700", color: "#1a0a0a", fontSize: "1.1rem" }}>4.9/5 Rating</div>
                  <div style={{ color: "#888", fontSize: "0.78rem" }}>5000+ verified reviews</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p style={{ color: "#e8486a", fontWeight: "700", fontSize: "0.85rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.6rem" }}>
              Why Choose Us?
            </p>
            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2rem, 3vw, 2.8rem)", fontWeight: "700",
              color: "#1a0a0a", lineHeight: "1.2", marginBottom: "1.2rem"
            }}>
              BloomGifts Kyun?<br />
              <span style={{ background: "linear-gradient(135deg, #e8486a, #c9a96e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Kuch Khaas Hain Hum
              </span>
            </h2>
            <p style={{ color: "#666", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "1.5rem" }}>
              2020 se Lahore mein shuru, aaj hum Pakistan bhar mein gift deliver karte hain. Har basket mein dil se mehnat aur pyaar shamil hota hai.
            </p>
            <div style={{ display: "flex", gap: "2.5rem" }}>
              {[{ n: "5000+", l: "Customers" }, { n: "200+", l: "Gift Designs" }, { n: "100%", l: "Satisfaction" }].map(s => (
                <div key={s.l}>
                  <div style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "2rem", fontWeight: "700", color: "#e8486a" }}>{s.n}</div>
                  <div style={{ fontSize: "0.78rem", color: "#888" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.2rem" }}>
          {features.map(f => (
            <div key={f.title} className="card-hover" style={{
              background: f.bg, borderRadius: "18px", padding: "1.8rem",
              border: `1px solid ${f.color}18`
            }}>
              <div style={{
                width: "54px", height: "54px", background: `${f.color}18`,
                borderRadius: "14px", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "1.6rem", marginBottom: "1rem"
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "1rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.4rem"
              }}>{f.title}</h3>
              <p style={{ color: "#666", fontSize: "0.83rem", lineHeight: "1.6" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
