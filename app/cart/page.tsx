"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const DELIVERY_FEE = 200;
const FREE_DELIVERY_THRESHOLD = 5000;

export default function CartPage() {
  const { items, removeFromCart, updateQty, clearCart, totalPrice, totalItems } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "BLOOM10") { setDiscount(0.10); setCouponMsg("✅ 10% discount applied!"); }
    else if (code === "GIFT20") { setDiscount(0.20); setCouponMsg("✅ 20% discount applied!"); }
    else if (code === "FIRST15") { setDiscount(0.15); setCouponMsg("✅ 15% first order discount!"); }
    else { setDiscount(0); setCouponMsg("❌ Invalid coupon code."); }
  };

  const delivery = totalPrice >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const discountAmt = Math.round(totalPrice * discount);
  const grandTotal = totalPrice - discountAmt + delivery;

  if (orderPlaced) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa", padding: "2rem" }}>
          <div style={{ textAlign: "center", maxWidth: "500px" }}>
            <div style={{ fontSize: "6rem", marginBottom: "1.5rem", animation: "float 2s ease infinite" }}>🎉</div>
            <h1 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "2.5rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.8rem" }}>
              Order Placed! 🌹
            </h1>
            <p style={{ color: "#666", fontSize: "1rem", lineHeight: "1.7", marginBottom: "2rem" }}>
              Shukriya! Aapka order confirm ho gaya hai. Hum jald hi WhatsApp pe delivery details bhejenge.
            </p>
            <div style={{ background: "white", borderRadius: "16px", padding: "1.5rem", marginBottom: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <p style={{ color: "#1a0a0a", fontWeight: "700", marginBottom: "0.5rem" }}>Order Summary</p>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>Total Paid: <strong style={{ color: "#e8486a" }}>Rs. {grandTotal.toLocaleString()}</strong></p>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>{totalItems} items • Delivery: {delivery === 0 ? "Free 🎁" : `Rs. ${delivery}`}</p>
            </div>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                background: "linear-gradient(135deg, #25d366, #128c7e)", color: "white",
                padding: "0.85rem 2rem", borderRadius: "50px", fontWeight: "700",
                textDecoration: "none", fontSize: "0.95rem"
              }}>💬 Track on WhatsApp</a>
              <Link href="/" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)", color: "white",
                padding: "0.85rem 2rem", borderRadius: "50px", fontWeight: "700",
                textDecoration: "none", fontSize: "0.95rem"
              }}>🛍️ Continue Shopping</Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "#fafafa", minHeight: "80vh", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "2.5rem", fontWeight: "700", color: "#1a0a0a" }}>
              Shopping Cart 🛒
            </h1>
            <p style={{ color: "#888", marginTop: "0.3rem" }}>
              {totalItems > 0 ? `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart` : "Your cart is empty"}
            </p>
          </div>

          {items.length === 0 ? (
            /* Empty Cart */
            <div style={{ textAlign: "center", padding: "5rem 1rem" }}>
              <div style={{ fontSize: "7rem", marginBottom: "1.5rem", opacity: 0.5 }}>🛒</div>
              <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.8rem", color: "#1a0a0a", marginBottom: "0.8rem" }}>
                Aapka cart khali hai
              </h2>
              <p style={{ color: "#888", marginBottom: "2rem", fontSize: "1rem" }}>
                Koi gift choose karein aur is cart ko bhar dein! 🎁
              </p>
              <Link href="/" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)", color: "white",
                padding: "0.9rem 2.5rem", borderRadius: "50px", fontWeight: "700",
                textDecoration: "none", fontSize: "1rem"
              }}>
                🌹 Shop Karo
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "2rem", alignItems: "start" }} className="cart-layout">

              {/* LEFT — Cart Items */}
              <div>
                {/* Clear cart */}
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
                  <button onClick={clearCart} style={{
                    background: "none", border: "1px solid #ffcdd2", color: "#e8486a",
                    padding: "0.4rem 1rem", borderRadius: "50px", cursor: "pointer",
                    fontSize: "0.8rem", fontWeight: "600"
                  }}>🗑️ Clear Cart</button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {items.map(item => (
                    <div key={item.id} style={{
                      background: "white", borderRadius: "18px",
                      padding: "1.2rem", boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                      display: "flex", gap: "1.2rem", alignItems: "center"
                    }}>
                      {/* Product image */}
                      <div style={{ position: "relative", width: "100px", height: "100px", borderRadius: "14px", overflow: "hidden", flexShrink: 0 }}>
                        <Image src={item.img} alt={item.name} fill style={{ objectFit: "cover" }} unoptimized />
                      </div>

                      {/* Details */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: "0.68rem", color: "#c9a96e", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "0.2rem" }}>
                          {item.category}
                        </p>
                        <h3 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.5rem", lineHeight: "1.3" }}>
                          {item.name}
                        </h3>
                        <p style={{ fontSize: "1.1rem", fontWeight: "700", color: "#e8486a", marginBottom: "0.7rem" }}>
                          Rs. {(item.price * item.qty).toLocaleString()}
                          {item.qty > 1 && <span style={{ fontSize: "0.75rem", color: "#aaa", fontWeight: "400", marginLeft: "0.3rem" }}>
                            (Rs. {item.price.toLocaleString()} × {item.qty})
                          </span>}
                        </p>

                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                          {/* Qty controls */}
                          <div style={{ display: "flex", alignItems: "center", gap: "0", border: "2px solid #fce8ed", borderRadius: "50px", overflow: "hidden" }}>
                            <button onClick={() => updateQty(item.id, item.qty - 1)} style={{
                              background: "none", border: "none", cursor: "pointer",
                              width: "36px", height: "36px", fontSize: "1.1rem",
                              color: "#e8486a", fontWeight: "700", display: "flex",
                              alignItems: "center", justifyContent: "center"
                            }}>−</button>
                            <span style={{ padding: "0 0.8rem", fontWeight: "700", color: "#1a0a0a", fontSize: "0.95rem", minWidth: "30px", textAlign: "center" }}>
                              {item.qty}
                            </span>
                            <button onClick={() => updateQty(item.id, item.qty + 1)} style={{
                              background: "none", border: "none", cursor: "pointer",
                              width: "36px", height: "36px", fontSize: "1.1rem",
                              color: "#e8486a", fontWeight: "700", display: "flex",
                              alignItems: "center", justifyContent: "center"
                            }}>+</button>
                          </div>

                          {/* Remove */}
                          <button onClick={() => removeFromCart(item.id)} style={{
                            background: "#fff5f5", border: "1px solid #ffcdd2",
                            color: "#e53935", padding: "0.35rem 0.9rem",
                            borderRadius: "50px", cursor: "pointer", fontSize: "0.78rem", fontWeight: "600"
                          }}>
                            🗑️ Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <div style={{ marginTop: "1.5rem" }}>
                  <Link href="/" style={{
                    color: "#e8486a", fontWeight: "600", textDecoration: "none",
                    fontSize: "0.88rem", display: "inline-flex", alignItems: "center", gap: "0.4rem"
                  }}>
                    ← Continue Shopping
                  </Link>
                </div>
              </div>

              {/* RIGHT — Order Summary */}
              <div style={{ position: "sticky", top: "90px" }}>
                <div style={{ background: "white", borderRadius: "20px", padding: "1.8rem", boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
                  <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.4rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "1.5rem" }}>
                    Order Summary
                  </h2>

                  {/* Line items */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "1.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "#555" }}>
                      <span>Subtotal ({totalItems} items)</span>
                      <span style={{ fontWeight: "600", color: "#1a0a0a" }}>Rs. {totalPrice.toLocaleString()}</span>
                    </div>
                    {discount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "#4caf50" }}>
                        <span>Discount ({Math.round(discount * 100)}%)</span>
                        <span style={{ fontWeight: "700" }}>− Rs. {discountAmt.toLocaleString()}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "#555" }}>
                      <span>Delivery</span>
                      <span style={{ fontWeight: "600", color: delivery === 0 ? "#4caf50" : "#1a0a0a" }}>
                        {delivery === 0 ? "🎁 FREE" : `Rs. ${delivery}`}
                      </span>
                    </div>
                    {totalPrice < FREE_DELIVERY_THRESHOLD && (
                      <div style={{
                        background: "#fff8e1", borderRadius: "10px",
                        padding: "0.6rem 0.8rem", fontSize: "0.75rem", color: "#f57c00"
                      }}>
                        🚚 Rs. {(FREE_DELIVERY_THRESHOLD - totalPrice).toLocaleString()} aur add karo — FREE delivery milegi!
                      </div>
                    )}
                  </div>

                  <div style={{ borderTop: "2px dashed #fce8ed", paddingTop: "1rem", marginBottom: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: "700", color: "#1a0a0a", fontSize: "1rem" }}>Total</span>
                      <span style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.6rem", fontWeight: "700", color: "#e8486a" }}>
                        Rs. {grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Coupon */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "0.82rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.5rem" }}>
                      🏷️ Coupon Code
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <input
                        type="text"
                        value={coupon}
                        onChange={e => setCoupon(e.target.value)}
                        placeholder="BLOOM10, GIFT20..."
                        style={{
                          flex: 1, padding: "0.65rem 1rem", borderRadius: "10px",
                          border: "2px solid #fce8ed", fontSize: "0.85rem", outline: "none",
                          fontFamily: "monospace", letterSpacing: "1px"
                        }}
                        onFocus={e => (e.target.style.borderColor = "#e8486a")}
                        onBlur={e => (e.target.style.borderColor = "#fce8ed")}
                      />
                      <button onClick={applyCoupon} style={{
                        background: "linear-gradient(135deg, #e8486a, #c0354f)",
                        color: "white", border: "none", borderRadius: "10px",
                        padding: "0.65rem 1rem", cursor: "pointer",
                        fontWeight: "700", fontSize: "0.82rem"
                      }}>Apply</button>
                    </div>
                    {couponMsg && (
                      <p style={{ fontSize: "0.78rem", marginTop: "0.5rem", color: couponMsg.startsWith("✅") ? "#4caf50" : "#e53935" }}>
                        {couponMsg}
                      </p>
                    )}
                    <p style={{ fontSize: "0.72rem", color: "#aaa", marginTop: "0.4rem" }}>
                      Try: BLOOM10 · GIFT20 · FIRST15
                    </p>
                  </div>

                  {/* Checkout CTA */}
                  <button
                    onClick={() => { clearCart(); setOrderPlaced(true); }}
                    style={{
                      width: "100%", padding: "1rem",
                      background: "linear-gradient(135deg, #e8486a, #c0354f)",
                      color: "white", border: "none", borderRadius: "50px",
                      fontWeight: "800", fontSize: "1rem", cursor: "pointer",
                      boxShadow: "0 8px 24px rgba(232,72,106,0.4)",
                      marginBottom: "0.8rem", transition: "all 0.2s"
                    }}
                  >
                    🎁 Place Order — Rs. {grandTotal.toLocaleString()}
                  </button>

                  <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                    display: "block", textAlign: "center", padding: "0.85rem",
                    background: "linear-gradient(135deg, #25d366, #128c7e)",
                    color: "white", borderRadius: "50px", fontWeight: "700",
                    textDecoration: "none", fontSize: "0.9rem",
                    marginBottom: "1.2rem"
                  }}>
                    💬 Order via WhatsApp
                  </a>

                  {/* Trust badges */}
                  <div style={{ display: "flex", justifyContent: "center", gap: "1.2rem", flexWrap: "wrap", paddingTop: "0.8rem", borderTop: "1px solid #fce8ed" }}>
                    {["🔒 Secure", "🚚 Fast Delivery", "✅ Authentic"].map(t => (
                      <span key={t} style={{ fontSize: "0.72rem", color: "#888", fontWeight: "600" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
