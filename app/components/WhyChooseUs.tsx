import Image from "next/image";

const features = [
  { icon: "🚚", title: "Same Day Delivery", desc: "Order before 3pm — same day delivery Lahore mein!", color: "#e8486a", bg: "#fff0f3" },
  { icon: "🌹", title: "Fresh Quality", desc: "100% fresh roses & original imported chocolates.", color: "#c9a96e", bg: "#fdf8ee" },
  { icon: "🎨", title: "Custom Packaging", desc: "Ribbon, card, box sab customize apni marzi se.", color: "#9c27b0", bg: "#f9f0ff" },
  { icon: "💰", title: "Best Prices", desc: "Premium quality, market ki lowest prices.", color: "#2196f3", bg: "#f0f8ff" },
  { icon: "⭐", title: "5000+ Happy Clients", desc: "Hazaaron khushiyan deliver ki hain!", color: "#f59e0b", bg: "#fffbf0" },
  { icon: "📞", title: "24/7 Support", desc: "WhatsApp ya call pe hamesha available hain.", color: "#4caf50", bg: "#f0fff4" },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad" style={{ background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Image + Text */}
        <div className="why-grid" style={{ marginBottom: "3rem" }}>
          <div className="why-img" style={{ position: "relative", borderRadius: "22px", overflow: "hidden", height: "400px" }}>
            <Image
              src="https://images.unsplash.com/photo-1512909006721-3d6018887383?w=700&q=85"
              alt="Gift arrangement" fill style={{ objectFit: "cover" }} unoptimized
            />
            {/* Float card */}
            <div style={{
              position: "absolute", bottom: "1.2rem", left: "1.2rem",
              background: "white", borderRadius: "14px", padding: "0.85rem 1.2rem",
              boxShadow: "0 8px 28px rgba(0,0,0,0.18)",
              display: "flex", alignItems: "center", gap: "0.7rem"
            }}>
              <span style={{ fontSize: "1.8rem" }}>⭐</span>
              <div>
                <div style={{ fontWeight: "700", color: "#1a0a0a", fontSize: "1rem" }}>4.9/5 Rating</div>
                <div style={{ color: "#999", fontSize: "0.72rem" }}>5000+ verified reviews</div>
              </div>
            </div>
          </div>

          <div>
            <span className="section-label">Why Choose Us?</span>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              BloomGifts Kyun?<br />
              <span className="gradient-text">Kuch Khaas Hain Hum</span>
            </h2>
            <p style={{ color: "#666", fontSize: "0.92rem", lineHeight: "1.8", marginBottom: "1.5rem" }}>
              2020 se Lahore mein shuru, aaj hum Pakistan bhar mein gift deliver karte hain. Har basket mein dil se mehnat aur pyaar hota hai.
            </p>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[{ n: "5000+", l: "Customers" }, { n: "200+", l: "Designs" }, { n: "100%", l: "Satisfaction" }].map(s => (
                <div key={s.l}>
                  <div style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.8rem", fontWeight: "700", color: "#e8486a", lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontSize: "0.72rem", color: "#999", marginTop: "0.15rem" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="why-features">
          {features.map(f => (
            <div key={f.title} className="why-feature-card card-hover" style={{
              background: f.bg, borderRadius: "16px", padding: "1.5rem",
              border: `1px solid ${f.color}20`
            }}>
              <div style={{
                width: "48px", height: "48px", background: `${f.color}18`,
                borderRadius: "12px", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "1.4rem", marginBottom: "0.8rem"
              }}>{f.icon}</div>
              <h3 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "0.95rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.35rem" }}>
                {f.title}
              </h3>
              <p style={{ color: "#666", fontSize: "0.8rem", lineHeight: "1.55" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
