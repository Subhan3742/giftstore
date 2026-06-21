"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <nav style={{
      background: "rgba(255,255,255,0.97)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid #fce8ed",
      position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 2px 20px rgba(232,72,106,0.08)",
    }}>
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        padding: "0 1.5rem", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: "70px",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "1.8rem" }}>🌹</span>
            <div>
              <span style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "1.4rem", fontWeight: "700",
                background: "linear-gradient(135deg, #e8486a, #c9a96e)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>BloomGifts</span>
              <div style={{
                fontSize: "0.55rem", color: "#c9a96e",
                letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600",
              }}>Premium Gift Store</div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
          {[
            { label: "Home", href: "/" },
            { label: "Roses", href: "/roses" },
            { label: "Chocolates", href: "/chocolates" },
            { label: "Custom Gifts", href: "/custom-gifts" },
            { label: "About", href: "/about" },
          ].map((item) => (
            <Link key={item.href} href={item.href} style={{
              textDecoration: "none", color: "#2d1a1a",
              fontWeight: "500", fontSize: "0.9rem", transition: "color 0.2s",
            }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#e8486a")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#2d1a1a")}
            >{item.label}</Link>
          ))}
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* Cart */}
          <Link href="/cart" style={{ textDecoration: "none", position: "relative", display: "flex", alignItems: "center" }}>
            <div style={{
              background: "none", cursor: "pointer",
              fontSize: "1.4rem", color: "#2d1a1a", padding: "0.3rem",
              display: "flex", alignItems: "center"
            }}>
              🛒
            </div>
            {totalItems > 0 && (
              <span style={{
                position: "absolute", top: "-2px", right: "-6px",
                background: "linear-gradient(135deg, #e8486a, #c0354f)",
                color: "white", borderRadius: "50%",
                width: "20px", height: "20px", fontSize: "0.65rem",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "800", boxShadow: "0 2px 8px rgba(232,72,106,0.5)",
                animation: "cartBounce 0.3s ease",
              }}>
                {totalItems}
              </span>
            )}
          </Link>

          {/* Order Now */}
          <Link href="/order" style={{
            background: "linear-gradient(135deg, #e8486a, #c0354f)",
            color: "white", padding: "0.5rem 1.3rem", borderRadius: "50px",
            fontWeight: "700", fontSize: "0.85rem", textDecoration: "none",
            boxShadow: "0 4px 14px rgba(232,72,106,0.35)"
          }}>
            Order Now
          </Link>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "1.4rem", display: "none",
          }} className="hamburger-btn" aria-label="Menu">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: "white", padding: "1rem 1.5rem", borderTop: "1px solid #fce8ed" }}>
          {[
            { label: "🏠 Home", href: "/" },
            { label: "🌹 Roses", href: "/roses" },
            { label: "🍫 Chocolates", href: "/chocolates" },
            { label: "🎁 Custom Gifts", href: "/custom-gifts" },
            { label: "ℹ️ About", href: "/about" },
            { label: "🛒 Cart", href: "/cart" },
          ].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} style={{
              display: "block", padding: "0.75rem 0",
              textDecoration: "none", color: "#2d1a1a",
              fontWeight: "500", borderBottom: "1px solid #fce8ed",
            }}>{item.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
        @keyframes cartBounce {
          0% { transform: scale(0.5); }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}</style>
    </nav>
  );
}
