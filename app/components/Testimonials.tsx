const reviews = [
  { name: "Ayesha Malik", location: "Lahore", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b631?w=80&q=80", text: "Maine apne husband ka birthday surprise plan kiya. BloomGifts ne ekdum gorgeous basket deliver ki — same day! Packaging itni beautiful thi 😍", rating: 5, product: "Birthday Gift Basket", date: "2 weeks ago" },
  { name: "Ahmed Raza", location: "Karachi", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80", text: "Valentine's Day pe roses + chocolate combo order kiya. Delivery time pe aayi, quality top-notch. Wife bohat khush thi. Highly recommended!", rating: 5, product: "Valentine Combo", date: "1 month ago" },
  { name: "Sara Khan", location: "Islamabad", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80", text: "Corporate gifting ke liye 50 custom baskets order ki — professionally packaged. Sab log bohat impress hue. Zaroor aao!", rating: 5, product: "Corporate Baskets", date: "3 weeks ago" },
  { name: "Hassan Ali", location: "Lahore", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80", text: "Behen ki wedding pe grand gift basket order ki. Exactly jo maanga woh mila — Ferrero, flowers, ribbons sab. Price bhi reasonable! ❤️", rating: 5, product: "Wedding Gift Basket", date: "1 week ago" },
];

export default function Testimonials() {
  return (
    <section className="section-pad" style={{ background: "#fafafa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className="section-label">Real Reviews</span>
          <h2 className="section-title">
            Happy <span className="gradient-text">Customers</span> 💝
          </h2>
          {/* Rating pill */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.8rem",
            background: "white", padding: "0.65rem 1.5rem", borderRadius: "50px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.07)", marginTop: "1rem"
          }}>
            <span style={{ fontSize: "1.8rem", fontWeight: "800", color: "#1a0a0a", fontFamily: "Georgia, serif" }}>4.9</span>
            <div>
              <div style={{ display: "flex", gap: "1px" }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: "1rem" }}>★</span>)}
              </div>
              <div style={{ fontSize: "0.7rem", color: "#aaa" }}>1,200+ reviews</div>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div key={i} className="card-hover" style={{
              background: "white", borderRadius: "18px", padding: "1.5rem",
              boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
              borderTop: "3px solid #e8486a"
            }}>
              <div style={{ display: "flex", marginBottom: "0.7rem" }}>
                {[1,2,3,4,5].map(j => <span key={j} style={{ color: "#f59e0b", fontSize: "0.95rem" }}>★</span>)}
              </div>

              <p style={{ color: "#444", fontSize: "0.86rem", lineHeight: "1.65", marginBottom: "1rem", fontStyle: "italic" }}>
                &ldquo;{r.text}&rdquo;
              </p>

              <span style={{
                display: "inline-block", background: "#fff0f3", color: "#e8486a",
                padding: "0.18rem 0.65rem", borderRadius: "20px",
                fontSize: "0.68rem", fontWeight: "700", marginBottom: "1rem"
              }}>{r.product}</span>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <div style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.avatar} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.85rem", color: "#1a0a0a", fontFamily: "var(--font-playfair), Georgia, serif" }}>{r.name}</div>
                    <div style={{ fontSize: "0.68rem", color: "#c9a96e" }}>📍 {r.location}</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.67rem", color: "#ccc" }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
