import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

const products = [
  { name: "Ferrero Rocher Box (24pcs)", price: 2500, oldPrice: 3200, desc: "Iconic Italian chocolates in gold gift box", tag: "Top Seller", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80" },
  { name: "Lindt Assorted Box", price: 3200, oldPrice: 4000, desc: "Swiss premium chocolate collection", tag: "Imported", img: "https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=500&q=80" },
  { name: "Belgian Chocolate Hamper", price: 4500, oldPrice: 6000, desc: "Luxury Belgian chocolates gift hamper", tag: "Premium", img: "https://images.unsplash.com/photo-1609501535765-17b4b9db5dc7?w=500&q=80" },
  { name: "Cadbury Celebrations Box", price: 1800, oldPrice: 2400, desc: "Assorted Cadbury chocolates", tag: "Popular", img: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=500&q=80" },
  { name: "Chocolate Truffle Box", price: 2200, oldPrice: 2800, desc: "Handmade artisan chocolate truffles", tag: "Handmade", img: "https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?w=500&q=80" },
  { name: "Heart Shaped Choc Box", price: 1600, oldPrice: 2200, desc: "Valentine special heart shaped box", tag: "Romantic", img: "https://images.unsplash.com/photo-1548705085-101177834f47?w=500&q=80" },
  { name: "Dark Chocolate Collection", price: 2800, oldPrice: 3500, desc: "Premium dark chocolates for connoisseurs", tag: "Dark", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80" },
  { name: "Custom Name Choc Box", price: 2000, oldPrice: 2600, desc: "Personalized chocolate box with name", tag: "Custom", img: "https://images.unsplash.com/photo-1511381939415-e44f157ef8e1?w=500&q=80" },
];

export default function ChocolatesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Banner */}
        <section style={{ position: "relative", height: "400px" }}>
          <Image
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1600&q=85"
            alt="Premium chocolate boxes"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
            unoptimized
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(0deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 100%)"
          }} />
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            flexDirection: "column", alignItems: "center", justifyContent: "center",
            textAlign: "center", padding: "1rem"
          }}>
            <h1 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: "700", color: "white", marginBottom: "0.8rem"
            }}>
              🍫 Premium Chocolate Boxes
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.05rem", maxWidth: "500px" }}>
              Ferrero Rocher, Lindt, Belgian — imported & local premium chocolates. Perfect for gifting!
            </p>
          </div>
        </section>

        {/* Products */}
        <section style={{ padding: "4rem 1.5rem", background: "#fafafa" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(268px, 1fr))", gap: "1.5rem" }}>
              {products.map((p, i) => (
                <div key={i} className="card-hover" style={{
                  background: "white", borderRadius: "18px", overflow: "hidden",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.09)"
                }}>
                  <div style={{ position: "relative", height: "220px" }}>
                    <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} unoptimized />
                    <span style={{
                      position: "absolute", top: "12px", left: "12px",
                      background: "#c9a96e", color: "white",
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
                        <span style={{ fontSize: "1.2rem", fontWeight: "700", color: "#c9a96e" }}>
                          Rs.{p.price.toLocaleString()}
                        </span>
                        <span style={{ fontSize: "0.75rem", color: "#bbb", textDecoration: "line-through", marginLeft: "0.35rem" }}>
                          {p.oldPrice.toLocaleString()}
                        </span>
                      </div>
                      <Link href="/order" style={{
                        background: "linear-gradient(135deg, #c9a96e, #a07840)",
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
