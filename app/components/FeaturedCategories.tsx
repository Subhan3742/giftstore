"use client";

import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Gift Baskets",
    subtitle: "Handcrafted wicker baskets",
    // Wicker/woven gift basket with wrapped items
    img: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=85",
    href: "/order",
    tag: "Most Popular",
    tagColor: "#e8486a",
  },
  {
    title: "Rose Bouquets",
    subtitle: "Fresh & silk roses",
    // Beautiful red rose bouquet
    img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=85",
    href: "/roses",
    tag: "Trending",
    tagColor: "#c0354f",
  },
  {
    title: "Chocolate Boxes",
    subtitle: "Premium imported chocolates",
    // Chocolates in a gift box
    img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=85",
    href: "/chocolates",
    tag: "Sweet Gifts",
    tagColor: "#c9a96e",
  },
  {
    title: "Custom Gifts",
    subtitle: "Personalized just for you",
    // Wrapped gift with ribbon
    img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&q=85",
    href: "/custom-gifts",
    tag: "Make It Special",
    tagColor: "#9c27b0",
  },
];

export default function FeaturedCategories() {
  return (
    <section style={{ padding: "5rem 1.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{
            color: "#e8486a", fontWeight: "700", fontSize: "0.85rem",
            letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.6rem"
          }}>
            Browse Our Collection
          </p>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: "700", color: "#1a0a0a"
          }}>
            Shop by{" "}
            <span style={{
              background: "linear-gradient(135deg, #e8486a, #c9a96e)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>Category</span>
          </h2>
        </div>

        {/* Masonry-style layout: first card tall, rest normal */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr 1fr 1fr",
          gridTemplateRows: "320px",
          gap: "1.2rem"
        }} className="cat-grid">
          {categories.map((cat, idx) => (
            <Link key={cat.title} href={cat.href} style={{ textDecoration: "none", display: "block" }}>
              <div style={{
                borderRadius: "20px", overflow: "hidden",
                boxShadow: "0 6px 24px rgba(0,0,0,0.13)",
                position: "relative", height: "100%",
                cursor: "pointer", transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(0,0,0,0.13)";
                }}
              >
                {/* Real photo */}
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  style={{ objectFit: "cover", objectPosition: idx === 1 ? "center 30%" : "center" }}
                  unoptimized
                />
                {/* Dark gradient */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(0deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.08) 55%)"
                }} />

                {/* Badge */}
                <div style={{
                  position: "absolute", top: "14px", left: "14px",
                  background: cat.tagColor, color: "white",
                  padding: "0.28rem 0.85rem", borderRadius: "20px",
                  fontSize: "0.7rem", fontWeight: "800",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.25)", letterSpacing: "0.3px"
                }}>
                  {cat.tag}
                </div>

                {/* Arrow */}
                <div style={{
                  position: "absolute", top: "12px", right: "12px",
                  background: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)",
                  width: "32px", height: "32px", borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.9rem", color: "white"
                }}>→</div>

                {/* Title */}
                <div style={{ position: "absolute", bottom: "1.2rem", left: "1.3rem", right: "1rem" }}>
                  <h3 style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: idx === 0 ? "1.5rem" : "1.25rem",
                    fontWeight: "700", color: "white", marginBottom: "0.25rem",
                    textShadow: "0 1px 8px rgba(0,0,0,0.4)"
                  }}>{cat.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "0.8rem" }}>{cat.subtitle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cat-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: 220px 220px !important;
          }
        }
        @media (max-width: 560px) {
          .cat-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: unset !important;
          }
          .cat-grid > a > div { height: 200px !important; }
        }
      `}</style>
    </section>
  );
}
