"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Roses", href: "/roses" },
  { label: "Chocolates", href: "/chocolates" },
  { label: "Custom Gifts", href: "/custom-gifts" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <>
      <nav style={{
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid #fce8ed",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 2px 16px rgba(232,72,106,0.07)",
      }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          padding: "0 1.2rem",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", height: "64px",
        }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <span style={{ fontSize: "1.6rem", lineHeight: 1 }}>🌹</span>
              <div>
                <div style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1.25rem", fontWeight: "700", lineHeight: 1,
                  background: "linear-gradient(135deg, #e8486a, #c9a96e)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>BloomGifts</div>
                <div style={{ fontSize: "0.5rem", color: "#c9a96e", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600" }}>
                  Premium Gift Store
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="nav-desktop" style={{ gap: "1.8rem", alignItems: "center" }}>
            {navLinks.map(item => (
              <Link key={item.href} href={item.href} style={{
                textDecoration: "none", color: "#2d1a1a",
                fontWeight: "500", fontSize: "0.88rem",
              }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = "#e8486a")}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = "#2d1a1a")}
              >{item.label}</Link>
            ))}
          </div>

          {/* Right */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            {/* Cart */}
            <Link href="/cart" style={{ textDecoration: "none", position: "relative", display: "flex", alignItems: "center", padding: "0.35rem" }}>
              <span style={{ fontSize: "1.35rem" }}>🛒</span>
              {totalItems > 0 && (
                <span style={{
                  position: "absolute", top: "0", right: "0",
                  background: "linear-gradient(135deg, #e8486a, #c0354f)",
                  color: "white", borderRadius: "50%",
                  width: "18px", height: "18px", fontSize: "0.6rem",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: "800", animation: "cartBounce 0.3s ease",
                  boxShadow: "0 2px 8px rgba(232,72,106,0.5)",
                }}>{totalItems}</span>
              )}
            </Link>

            {/* Order Now — hidden on very small */}
            <Link href="/order" className="btn-primary nav-order-btn" style={{ fontSize: "0.8rem", padding: "0.48rem 1.1rem" }}>
              Order Now
            </Link>

            {/* Hamburger */}
            <button onClick={() => setOpen(o => !o)} className="nav-hamburger" style={{
              background: open ? "#fff0f3" : "none",
              border: "none", cursor: "pointer",
              width: "38px", height: "38px", borderRadius: "10px",
              alignItems: "center", justifyContent: "center", flexShrink: 0,
            }} aria-label="Menu" aria-expanded={open}>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", alignItems: "center" }}>
                <span style={{ display: "block", width: open ? "18px" : "20px", height: "2px", background: "#e8486a", borderRadius: "2px", transition: "all 0.25s", transform: open ? "rotate(45deg) translate(5px,5px)" : "none" }} />
                <span style={{ display: "block", width: "14px", height: "2px", background: "#e8486a", borderRadius: "2px", opacity: open ? 0 : 1, transition: "all 0.25s" }} />
                <span style={{ display: "block", width: open ? "18px" : "20px", height: "2px", background: "#e8486a", borderRadius: "2px", transition: "all 0.25s", transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="mobile-drawer" style={{
            background: "white", borderTop: "1px solid #fce8ed",
            padding: "0.5rem 1.2rem 1rem",
          }}>
            {[
              { label: "🏠 Home", href: "/" },
              { label: "🌹 Roses", href: "/roses" },
              { label: "🍫 Chocolates", href: "/chocolates" },
              { label: "🎁 Custom Gifts", href: "/custom-gifts" },
              { label: "ℹ️ About", href: "/about" },
              { label: "🛒 Cart", href: "/cart" },
            ].map(item => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} style={{
                display: "flex", alignItems: "center",
                padding: "0.85rem 0.5rem",
                textDecoration: "none", color: "#2d1a1a",
                fontWeight: "500", fontSize: "0.95rem",
                borderBottom: "1px solid #fce8ed",
              }}>{item.label}</Link>
            ))}
            <Link href="/order" onClick={() => setOpen(false)} style={{
              display: "block", marginTop: "0.8rem",
              background: "linear-gradient(135deg, #e8486a, #c0354f)",
              color: "white", padding: "0.85rem", borderRadius: "14px",
              fontWeight: "700", textDecoration: "none", textAlign: "center",
              fontSize: "0.95rem",
            }}>🎁 Place an Order</Link>
          </div>
        )}

        <style>{`
          @keyframes cartBounce {
            0%  { transform: scale(0.4); }
            70% { transform: scale(1.25); }
            100%{ transform: scale(1); }
          }
          @media (max-width: 400px) {
            .nav-order-btn { display: none !important; }
          }
        `}</style>
      </nav>

      {/* ─── Mobile Bottom Nav ─── */}
      <nav className="mobile-bottom-nav" role="navigation" aria-label="Mobile navigation">
        {[
          { icon: "🏠", label: "Home", href: "/" },
          { icon: "🌹", label: "Roses", href: "/roses" },
          { icon: "🛒", label: `Cart${totalItems > 0 ? ` (${totalItems})` : ""}`, href: "/cart", highlight: totalItems > 0 },
          { icon: "🍫", label: "Chocs", href: "/chocolates" },
          { icon: "🎁", label: "Custom", href: "/custom-gifts" },
        ].map(item => (
          <Link key={item.href} href={item.href} style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "2px", textDecoration: "none",
            padding: "0.4rem 0",
            color: item.highlight ? "#e8486a" : "#666",
          }}>
            <span style={{ fontSize: "1.3rem", lineHeight: 1 }}>{item.icon}</span>
            <span style={{ fontSize: "0.6rem", fontWeight: "600", letterSpacing: "0.3px" }}>
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
