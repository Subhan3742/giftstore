const reviews = [
  {
    name: "Ayesha Malik",
    location: "Lahore",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b631?w=80&q=80",
    text: "Maine apne husband ka birthday surprise plan kiya. BloomGifts ne ekdum gorgeous basket deliver ki — same day! Packaging itni beautiful thi, husband bhi khush ho gaye 😍",
    rating: 5,
    product: "Birthday Gift Basket",
    date: "2 weeks ago",
  },
  {
    name: "Ahmed Raza",
    location: "Karachi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    text: "Valentine's Day pe roses + chocolate combo order kiya tha. Delivery time pe aayi, quality ekdum top-notch. Wife bohat khush thi. BloomGifts highly recommended!",
    rating: 5,
    product: "Valentine Combo",
    date: "1 month ago",
  },
  {
    name: "Sara Khan",
    location: "Islamabad",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    text: "Corporate gifting ke liye 50 custom baskets order ki — professionally packaged, name ke saath. Sab log bohat impress hue. Zaroor aaon gers!",
    rating: 5,
    product: "Corporate Gift Baskets",
    date: "3 weeks ago",
  },
  {
    name: "Hassan Ali",
    location: "Lahore",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
    text: "Behen ki wedding pe grand gift basket order ki. Exactly jo maanga woh mila — Ferrero, flowers, ribbons sab kuch. Price bhi reasonable tha. Love BloomGifts! ❤️",
    rating: 5,
    product: "Wedding Gift Basket",
    date: "1 week ago",
  },
];

export default function Testimonials() {
  return (
    <section style={{ padding: "5rem 1.5rem", background: "#fafafa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ color: "#e8486a", fontWeight: "700", fontSize: "0.85rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.6rem" }}>
            Real Reviews
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: "700", color: "#1a0a0a" }}>
            Happy <span style={{ background: "linear-gradient(135deg, #e8486a, #c9a96e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Customers</span> 💝
          </h2>
          {/* Overall rating bar */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "1rem",
            background: "white", padding: "0.8rem 2rem", borderRadius: "50px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginTop: "1.2rem"
          }}>
            <span style={{ fontSize: "2rem", fontWeight: "800", color: "#1a0a0a", fontFamily: "Georgia, serif" }}>4.9</span>
            <div>
              <div style={{ display: "flex", gap: "2px" }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: "1.1rem" }}>★</span>)}
              </div>
              <div style={{ fontSize: "0.75rem", color: "#888", marginTop: "1px" }}>Based on 1,200+ reviews</div>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "1.5rem" }}>
          {reviews.map((r, i) => (
            <div key={i} className="card-hover" style={{
              background: "white", borderRadius: "20px", padding: "1.8rem",
              boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
              borderTop: "3px solid #e8486a"
            }}>
              {/* Stars */}
              <div style={{ display: "flex", marginBottom: "0.8rem" }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: "1rem" }}>★</span>)}
              </div>

              <p style={{
                color: "#444", fontSize: "0.88rem", lineHeight: "1.7",
                marginBottom: "1.3rem", fontStyle: "italic"
              }}>
                &ldquo;{r.text}&rdquo;
              </p>

              {/* Product tag */}
              <span style={{
                display: "inline-block",
                background: "#fff0f3", color: "#e8486a",
                padding: "0.2rem 0.7rem", borderRadius: "20px",
                fontSize: "0.7rem", fontWeight: "700", marginBottom: "1.2rem"
              }}>
                {r.product}
              </span>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                  <div style={{
                    width: "42px", height: "42px", borderRadius: "50%",
                    overflow: "hidden", position: "relative", flexShrink: 0,
                    background: "linear-gradient(135deg, #ffe0e8, #faebd7)"
                  }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.avatar} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.88rem", color: "#1a0a0a", fontFamily: "var(--font-playfair), Georgia, serif" }}>
                      {r.name}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "#c9a96e" }}>📍 {r.location}</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.7rem", color: "#bbb" }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
