import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

const roseProducts = [
  { name: "Classic Red Roses (6pcs)", price: 800, oldPrice: 1200, desc: "6 fresh red roses — romantic & timeless", tag: "Popular", img: "https://images.unsplash.com/photo-1548610762-c18f2a5aa0a3?w=500&q=80" },
  { name: "Red Rose Bouquet (12pcs)", price: 1200, oldPrice: 1800, desc: "12 fresh red roses with ribbon & greeting card", tag: "Best Seller", img: "https://images.unsplash.com/photo-1487530811015-780f3bc6c9e4?w=500&q=80" },
  { name: "Pink Rose Bouquet (12pcs)", price: 1100, oldPrice: 1600, desc: "Soft pink roses — sweet & elegant", tag: "Trending", img: "https://images.unsplash.com/photo-1490750967868-88df5691cc4d?w=500&q=80" },
  { name: "White Rose Bouquet (12pcs)", price: 1300, oldPrice: 1900, desc: "Pure white roses for special moments", tag: "Premium", img: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=500&q=80" },
  { name: "Yellow Rose Bouquet", price: 1000, oldPrice: 1500, desc: "Friendship aur happiness ke liye", tag: "Cheerful", img: "https://images.unsplash.com/photo-1592500595399-67e33f942fa3?w=500&q=80" },
  { name: "Grand Rose Bouquet (24pcs)", price: 2200, oldPrice: 3000, desc: "24 roses in luxury packaging", tag: "Grand", img: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500&q=80" },
  { name: "Rose + Chocolate Combo", price: 2500, oldPrice: 3500, desc: "Roses + premium chocolate box", tag: "Combo", img: "https://images.unsplash.com/photo-1548705085-101177834f47?w=500&q=80" },
  { name: "Mixed Color Bouquet", price: 1500, oldPrice: 2200, desc: "Red, pink & white roses together", tag: "Colorful", img: "https://images.unsplash.com/photo-1455103306-4de8afb6e5c0?w=500&q=80" },
  { name: "100 Roses Arrangement", price: 8500, oldPrice: 12000, desc: "Ultimate grand gesture — 100 roses!", tag: "Luxury", img: "https://images.unsplash.com/photo-1537530360953-3b8b369e01fe?w=500&q=80" },
];

export default function RosesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section style={{ position: "relative", height: "400px" }}>
          <Image
            src="https://images.unsplash.com/photo-1487530811015-780f3bc6c9e4?w=1600&q=85"
            alt="Rose bouquets"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
            unoptimized
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)"
          }} />
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            flexDirection: "column", alignItems: "center", justifyContent: "center",
            textAlign: "center", padding: "1rem"
          }}>
            <h1 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: "700", color: "white", marginBottom: "0.8rem",
              textShadow: "0 2px 20px rgba(0,0,0,0.4)"
            }}>
              🌹 Fresh Rose Bouquets
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", maxWidth: "500px" }}>
              Pakistan&apos;s freshest roses — perfectly wrapped for every occasion. Same-day delivery available!
            </p>
          </div>
        </section>

        {/* Products */}
        <section style={{ padding: "4rem 1.5rem", background: "#fafafa" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(268px, 1fr))", gap: "1.5rem" }}>
              {roseProducts.map((p, i) => (
                <div key={i} className="card-hover" style={{
                  background: "white", borderRadius: "18px", overflow: "hidden",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.09)"
                }}>
                  <div style={{ position: "relative", height: "220px" }}>
                    <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} unoptimized />
                    <span style={{
                      position: "absolute", top: "12px", left: "12px",
                      background: "#e8486a", color: "white",
                      padding: "0.25rem 0.7rem", borderRadius: "20px",
                      fontSize: "0.7rem", fontWeight: "700"
                    }}>{p.tag}</span>
                    <div style={{
                      position: "absolute", bottom: "10px", right: "10px",
                      background: "#1a0a0a", color: "white",
                      padding: "0.2rem 0.5rem", borderRadius: "8px",
                      fontSize: "0.65rem", fontWeight: "700"
                    }}>
                      {Math.round((1 - p.price / p.oldPrice) * 100)}% OFF
                    </div>
                  </div>
                  <div style={{ padding: "1.2rem" }}>
                    <h3 style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "1rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.4rem"
                    }}>{p.name}</h3>
                    <p style={{ fontSize: "0.8rem", color: "#888", marginBottom: "0.9rem" }}>{p.desc}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <span style={{ fontSize: "1.2rem", fontWeight: "700", color: "#e8486a" }}>
                          Rs.{p.price.toLocaleString()}
                        </span>
                        <span style={{ fontSize: "0.75rem", color: "#bbb", textDecoration: "line-through", marginLeft: "0.35rem" }}>
                          {p.oldPrice.toLocaleString()}
                        </span>
                      </div>
                      <Link href="/order" style={{
                        background: "linear-gradient(135deg, #e8486a, #c0354f)",
                        color: "white", padding: "0.5rem 1.1rem",
                        borderRadius: "50px", fontSize: "0.78rem",
                        fontWeight: "700", textDecoration: "none"
                      }}>Order</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
