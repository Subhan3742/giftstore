"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Luxury Birthday Gift Basket", category: "Baskets", price: 3500, oldPrice: 5000, rating: 4.9, reviews: 342, badge: "Best Seller", badgeColor: "#e8486a", desc: "Wicker basket with chocolates, chips, juices & snacks", img: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=500&q=85" },
  { id: 2, name: "Red Rose Bouquet (12 Roses)", category: "Roses", price: 1200, oldPrice: 1800, rating: 4.9, reviews: 289, badge: "Popular", badgeColor: "#c0354f", desc: "12 fresh red roses with ribbon & greeting card", img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&q=85" },
  { id: 3, name: "Ferrero Rocher Gift Box", category: "Chocolates", price: 2500, oldPrice: 3200, rating: 4.8, reviews: 218, badge: "Top Rated", badgeColor: "#c9a96e", desc: "24 Ferrero Rocher in premium gold gift box", img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500&q=85" },
  { id: 4, name: "Eid Special Gift Hamper", category: "Baskets", price: 4200, oldPrice: 6000, rating: 5.0, reviews: 198, badge: "🔥 Hot", badgeColor: "#ff6b35", desc: "Premium Eid hamper with sweets, dry fruits & gifts", img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=85" },
  { id: 5, name: "Custom Name Gift Box", category: "Custom", price: 2200, oldPrice: 3000, rating: 4.8, reviews: 167, badge: "Custom", badgeColor: "#9c27b0", desc: "Personalized box with name, photo & message", img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500&q=85" },
  { id: 6, name: "Valentine Combo", category: "Combo", price: 3800, oldPrice: 5500, rating: 5.0, reviews: 203, badge: "💝 Romantic", badgeColor: "#e8486a", desc: "12 roses + Ferrero box + greeting card", img: "https://images.unsplash.com/photo-1548705085-101177834f47?w=500&q=85" },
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

  const handleAdd = (p: typeof products[0]) => {
    addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, category: p.category });
    setAdded(prev => [...prev, p.id]);
    setTimeout(() => setAdded(prev => prev.filter(x => x !== p.id)), 2000);
  };

  return (
    <section className="section-pad" style={{ background: "#fafafa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="section-label">Our Products</span>
          <h2 className="section-title">
            Best <span className="gradient-text">Sellers</span>
          </h2>
        </div>

        {/* Scrollable filter pills — great on mobile */}
        <div className="filter-scroll" style={{ justifyContent: "flex-start", marginBottom: "1.8rem" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "0.48rem 1.2rem", borderRadius: "50px", cursor: "pointer", flexShrink: 0,
              border: filter === f ? "none" : "2px solid #e5d0d5",
              background: filter === f ? "linear-gradient(135deg, #e8486a, #c0354f)" : "white",
              color: filter === f ? "white" : "#7a5560",
              fontWeight: "600", fontSize: "0.83rem",
            }}>{f}</button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className="card-hover" style={{
              background: "white", borderRadius: "16px",
              overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}>
              {/* Image */}
              <div className="product-img" style={{ position: "relative", height: "210px" }}>
                <Image src={product.img} alt={product.name} fill style={{ objectFit: "cover" }} unoptimized />
                <span style={{
                  position: "absolute", top: "10px", left: "10px",
                  background: product.badgeColor, color: "white",
                  padding: "0.22rem 0.65rem", borderRadius: "20px",
                  fontSize: "0.66rem", fontWeight: "800",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
                }}>{product.badge}</span>
                <button
                  onClick={() => setWishlist(w => w.includes(product.id) ? w.filter(x => x !== product.id) : [...w, product.id])}
                  style={{
                    position: "absolute", top: "8px", right: "8px",
                    background: "white", border: "none", borderRadius: "50%",
                    width: "32px", height: "32px", cursor: "pointer", fontSize: "0.9rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }} aria-label="Wishlist">
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>
                <div style={{
                  position: "absolute", bottom: "8px", right: "8px",
                  background: "rgba(0,0,0,0.72)", color: "white",
                  padding: "0.18rem 0.5rem", borderRadius: "6px",
                  fontSize: "0.62rem", fontWeight: "700"
                }}>{Math.round((1 - product.price / product.oldPrice) * 100)}% OFF</div>
              </div>

              {/* Info */}
              <div className="product-info" style={{ padding: "0.9rem 1rem 1rem" }}>
                <p style={{ fontSize: "0.62rem", color: "#c9a96e", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "0.2rem" }}>
                  {product.category}
                </p>
                <h3 className="product-name" style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "0.95rem", fontWeight: "700", color: "#1a0a0a",
                  lineHeight: "1.3", marginBottom: "0.28rem"
                }}>{product.name}</h3>
                <p className="product-desc" style={{ fontSize: "0.75rem", color: "#999", marginBottom: "0.6rem", lineHeight: "1.4" }}>
                  {product.desc}
                </p>

                {/* Stars */}
                <div style={{ display: "flex", alignItems: "center", gap: "2px", marginBottom: "0.75rem" }}>
                  {[1,2,3,4,5].map(i => (
                    <span key={i} style={{ color: i <= Math.floor(product.rating) ? "#f59e0b" : "#e0e0e0", fontSize: "0.8rem" }}>★</span>
                  ))}
                  <span style={{ fontSize: "0.68rem", color: "#bbb", marginLeft: "3px" }}>({product.reviews})</span>
                </div>

                {/* Price + Cart */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem" }}>
                  <div>
                    <span className="product-price" style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.2rem", fontWeight: "700", color: "#e8486a" }}>
                      Rs.{product.price.toLocaleString()}
                    </span>
                    <span style={{ fontSize: "0.7rem", color: "#ccc", textDecoration: "line-through", marginLeft: "0.3rem" }}>
                      {product.oldPrice.toLocaleString()}
                    </span>
                  </div>
                  <button onClick={() => handleAdd(product)} className="product-cart-btn" style={{
                    background: added.includes(product.id)
                      ? "linear-gradient(135deg, #4caf50, #388e3c)"
                      : "linear-gradient(135deg, #e8486a, #c0354f)",
                    color: "white", padding: "0.48rem 1rem",
                    borderRadius: "50px", fontSize: "0.75rem",
                    fontWeight: "700", border: "none", cursor: "pointer",
                    transition: "all 0.25s", whiteSpace: "nowrap",
                  }}>
                    {added.includes(product.id) ? "✓ Added!" : "+ Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link href="/order" className="btn-outline">View All Products →</Link>
        </div>
      </div>
    </section>
  );
}
