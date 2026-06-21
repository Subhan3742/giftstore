"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Luxury Birthday Gift Basket", category: "Baskets", price: 3500, oldPrice: 5000, rating: 4.9, reviews: 342, badge: "Best Seller", badgeColor: "#e8486a", desc: "Wicker basket with chocolates, chips, juices & snacks", img: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=500&q=85" },
  { id: 2, name: "Red Rose Bouquet (12 Roses)", category: "Roses", price: 1200, oldPrice: 1800, rating: 4.9, reviews: 289, badge: "Popular", badgeColor: "#c0354f", desc: "12 fresh red roses with ribbon & greeting card", img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&q=85" },
  { id: 3, name: "Ferrero Rocher Gift Box (24pcs)", category: "Chocolates", price: 2500, oldPrice: 3200, rating: 4.8, reviews: 218, badge: "Top Rated", badgeColor: "#c9a96e", desc: "24 Ferrero Rocher in premium gold gift box", img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500&q=85" },
  { id: 4, name: "Eid Special Gift Hamper", category: "Baskets", price: 4200, oldPrice: 6000, rating: 5.0, reviews: 198, badge: "🔥 Hot", badgeColor: "#ff6b35", desc: "Premium Eid hamper with sweets, dry fruits & gifts", img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=85" },
  { id: 5, name: "Custom Name Gift Box", category: "Custom", price: 2200, oldPrice: 3000, rating: 4.8, reviews: 167, badge: "Custom", badgeColor: "#9c27b0", desc: "Personalized box with name, photo & message", img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500&q=85" },
  { id: 6, name: "Valentine Roses + Chocolate", category: "Combo", price: 3800, oldPrice: 5500, rating: 5.0, reviews: 203, badge: "💝 Romantic", badgeColor: "#e8486a", desc: "12 roses + Ferrero box + greeting card combo", img: "https://images.unsplash.com/photo-1548705085-101177834f47?w=500&q=85" },
  { id: 7, name: "Baby Shower Gift Basket", category: "Baskets", price: 3200, oldPrice: 4500, rating: 4.9, reviews: 134, badge: "👶 New", badgeColor: "#2196f3", desc: "Johnson's baby products in wicker basket", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=85" },
  { id: 8, name: "Assorted Chocolate Hamper", category: "Chocolates", price: 4500, oldPrice: 6000, rating: 4.8, reviews: 145, badge: "Premium", badgeColor: "#c9a96e", desc: "Lindt, Ferrero & Belgian chocolates collection", img: "https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=500&q=85" },
];

const filters = ["All", "Baskets", "Roses", "Chocolates", "Custom", "Combo"];

export default function BestSellers() {
  const [filter, setFilter] = useState("All");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [added, setAdded] = useState<number[]>([]);
  const { addToCart } = useCart();

  const filtered = filter === "All" ? products : products.filter(p => p.category === filter);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      category: product.category,
    });
    setAdded(prev => [...prev, product.id]);
    setTimeout(() => setAdded(prev => prev.filter(x => x !== product.id)), 2000);
  };

  return (
    <section style={{ padding: "5rem 1.5rem", background: "#fafafa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p style={{ color: "#e8486a", fontWeight: "700", fontSize: "0.85rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.6rem" }}>
            Our Products
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: "700", color: "#1a0a0a" }}>
            Best{" "}
            <span style={{ background: "linear-gradient(135deg, #e8486a, #c9a96e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Sellers
            </span>
          </h2>
        </div>

        {/* Filter pills */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "0.5rem 1.4rem", borderRadius: "50px", cursor: "pointer",
              border: filter === f ? "none" : "2px solid #e5d0d5",
              background: filter === f ? "linear-gradient(135deg, #e8486a, #c0354f)" : "white",
              color: filter === f ? "white" : "#7a5560",
              fontWeight: "600", fontSize: "0.85rem", transition: "all 0.2s",
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(268px, 1fr))", gap: "1.5rem" }}>
          {filtered.map(product => (
            <div key={product.id} style={{
              background: "white", borderRadius: "18px",
              overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.09)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(232,72,106,0.18)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.09)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "230px" }}>
                <Image src={product.img} alt={product.name} fill style={{ objectFit: "cover" }} unoptimized />

                {/* Badge */}
                <span style={{
                  position: "absolute", top: "12px", left: "12px",
                  background: product.badgeColor, color: "white",
                  padding: "0.25rem 0.75rem", borderRadius: "20px",
                  fontSize: "0.68rem", fontWeight: "800",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
                }}>{product.badge}</span>

                {/* Wishlist */}
                <button onClick={() => setWishlist(w => w.includes(product.id) ? w.filter(x => x !== product.id) : [...w, product.id])} style={{
                  position: "absolute", top: "10px", right: "10px",
                  background: "white", border: "none", borderRadius: "50%",
                  width: "36px", height: "36px", cursor: "pointer",
                  fontSize: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }} aria-label="Wishlist">
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>

                {/* Discount pill */}
                <div style={{
                  position: "absolute", bottom: "10px", right: "10px",
                  background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)",
                  color: "white", padding: "0.22rem 0.6rem", borderRadius: "8px",
                  fontSize: "0.67rem", fontWeight: "700"
                }}>
                  {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "1.1rem 1.25rem 1.25rem" }}>
                <p style={{ fontSize: "0.65rem", color: "#c9a96e", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.3rem" }}>
                  {product.category}
                </p>
                <h3 style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1rem", fontWeight: "700", color: "#1a0a0a",
                  marginBottom: "0.35rem", lineHeight: "1.3"
                }}>
                  {product.name}
                </h3>
                <p style={{ fontSize: "0.78rem", color: "#999", marginBottom: "0.7rem", lineHeight: "1.4" }}>
                  {product.desc}
                </p>

                {/* Stars */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.9rem" }}>
                  {[1,2,3,4,5].map(i => (
                    <span key={i} style={{ color: i <= Math.floor(product.rating) ? "#f59e0b" : "#e0e0e0", fontSize: "0.88rem" }}>★</span>
                  ))}
                  <span style={{ fontSize: "0.72rem", color: "#aaa", marginLeft: "2px" }}>({product.reviews})</span>
                </div>

                {/* Price + CTA */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                  <div>
                    <span style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.3rem", fontWeight: "700", color: "#e8486a" }}>
                      Rs.{product.price.toLocaleString()}
                    </span>
                    <span style={{ fontSize: "0.73rem", color: "#ccc", textDecoration: "line-through", marginLeft: "0.35rem" }}>
                      {product.oldPrice.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    style={{
                      background: added.includes(product.id)
                        ? "linear-gradient(135deg, #4caf50, #388e3c)"
                        : "linear-gradient(135deg, #e8486a, #c0354f)",
                      color: "white", padding: "0.52rem 1.1rem",
                      borderRadius: "50px", fontSize: "0.78rem",
                      fontWeight: "700", border: "none", cursor: "pointer",
                      transition: "all 0.3s ease", whiteSpace: "nowrap",
                      boxShadow: "0 4px 12px rgba(232,72,106,0.3)"
                    }}
                  >
                    {added.includes(product.id) ? "✓ Added!" : "+ Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/order" style={{
            display: "inline-block", padding: "0.9rem 2.5rem",
            border: "2px solid #e8486a", color: "#e8486a",
            borderRadius: "50px", fontWeight: "700", textDecoration: "none",
            fontSize: "0.95rem", transition: "all 0.2s"
          }}>
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
}
