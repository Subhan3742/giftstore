"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const DELIVERY_FEE = 200;
const FREE_THRESHOLD = 5000;

export default function CartPage() {
  const { items, removeFromCart, updateQty, clearCart, totalPrice, totalItems } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [placed, setPlaced] = useState(false);

  const applyCoupon = () => {
    const c = coupon.trim().toUpperCase();
    if (c === "BLOOM10")  { setDiscount(0.10); setCouponMsg("✅ 10% discount applied!"); }
    else if (c === "GIFT20")  { setDiscount(0.20); setCouponMsg("✅ 20% discount applied!"); }
    else if (c === "FIRST15") { setDiscount(0.15); setCouponMsg("✅ 15% first order discount!"); }
    else { setDiscount(0); setCouponMsg("❌ Invalid coupon code."); }
  };

  const delivery = totalPrice >= FREE_THRESHOLD ? 0 : DELIVERY_FEE;
  const discountAmt = Math.round(totalPrice * discount);
  const grandTotal = totalPrice - discountAmt + delivery;

  /* ── Success screen ── */
  if (placed) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa", padding: "2rem 1.2rem" }}>
          <div style={{ textAlign: "center", maxWidth: "460px", width: "100%" }}>
            <div style={{ fontSize: "5rem", marginBottom: "1.2rem" }}>🎉</div>
            <h1 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(1.8rem,5vw,2.5rem)", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.7rem" }}>
              Order Placed! 🌹
            </h1>
            <p style={{ color: "#666", fontSize: "0.92rem", lineHeight: "1.7", marginBottom: "1.5rem" }}>
              Shukriya! Aapka order confirm ho gaya. Hum jald hi WhatsApp pe delivery details bhejenge.
            </p>
            <div style={{ background: "white", borderRadius: "16px", padding: "1.2rem", marginBottom: "1.8rem", boxShadow: "0 4px 18px rgba(0,0,0,0.08)" }}>
              <p style={{ fontWeight: "700", color: "#1a0a0a", marginBottom: "0.4rem", fontSize: "0.9rem" }}>Order Summary</p>
              <p style={{ color: "#666", fontSize: "0.88rem" }}>Total: <strong style={{ color: "#e8486a" }}>Rs. {grandTotal.toLocaleString()}</strong></p>
              <p style={{ color: "#666", fontSize: "0.88rem" }}>Delivery: {delivery === 0 ? "Free 🎁" : `Rs. ${delivery}`}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                background: "linear-gradient(135deg, #25d366, #128c7e)", color: "white",
                padding: "0.9rem", borderRadius: "50px", fontWeight: "700",
                textDecoration: "none", fontSize: "0.95rem", textAlign: "center"
              }}>💬 Track on WhatsApp</a>
              <Link href="/" style={{
                background: "linear-gradient(135deg, #e8486a, #c0354f)", color: "white",
                padding: "0.9rem", borderRadius: "50px", fontWeight: "700",
                textDecoration: "none", fontSize: "0.95rem", textAlign: "center"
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
      <main style={{ background: "#fafafa", minHeight: "80vh", padding: "2rem 1.2rem 3rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: "1.5rem" }}>
            <h1 className="cart-page-title" style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "2.2rem", fontWeight: "700", color: "#1a0a0a" }}>
              Shopping Cart 🛒
            </h1>
            <p style={{ color: "#999", marginTop: "0.2rem", fontSize: "0.88rem" }}>
              {totalItems > 0 ? `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart` : "Your cart is empty"}
            </p>
          </div>

          {items.length === 0 ? (
            /* ── Empty ── */
            <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
              <div style={{ fontSize: "6rem", marginBottom: "1.2rem", opacity: 0.4 }}>🛒</div>
              <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.6rem", color: "#1a0a0a", marginBottom: "0.7rem" }}>
                Aapka cart khali hai
              </h2>
              <p style={{ color: "#999", marginBottom: "1.8rem", fontSize: "0.92rem" }}>Koi gift choose karein! 🎁</p>
              <Link href="/" className="btn-primary">🌹 Shop Karo</Link>
            </div>
          ) : (
            <div className="cart-layout">

              {/* ── Items ── */}
              <div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "0.8rem" }}>
                  <button onClick={clearCart} style={{
                    background: "none", border: "1px solid #ffcdd2", color: "#e8486a",
                    padding: "0.38rem 1rem", borderRadius: "50px", cursor: "pointer",
                    fontSize: "0.78rem", fontWeight: "600"
                  }}>🗑️ Clear Cart</button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {items.map(item => (
                    <div key={item.id} className="cart-item-row" style={{
                      background: "white", borderRadius: "16px", padding: "1rem",
                      boxShadow: "0 3px 14px rgba(0,0,0,0.07)",
                      display: "flex", gap: "1rem", alignItems: "flex-start",
                    }}>
                      {/* Image */}
                      <div className="cart-item-img" style={{
                        position: "relative", width: "88px", height: "88px",
                        borderRadius: "12px", overflow: "hidden", flexShrink: 0
                      }}>
                        <Image src={item.img} alt={item.name} fill style={{ objectFit: "cover" }} unoptimized />
                      </div>

                      {/* Details */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: "0.62rem", color: "#c9a96e", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "0.15rem" }}>
                          {item.category}
                        </p>
                        <h3 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "0.92rem", fontWeight: "700", color: "#1a0a0a", lineHeight: "1.3", marginBottom: "0.4rem" }}>
                          {item.name}
                        </h3>
                        <p style={{ fontSize: "1rem", fontWeight: "700", color: "#e8486a", marginBottom: "0.6rem" }}>
                          Rs. {(item.price * item.qty).toLocaleString()}
                          {item.qty > 1 && <span style={{ fontSize: "0.7rem", color: "#bbb", fontWeight: "400", marginLeft: "0.3rem" }}>× {item.qty}</span>}
                        </p>

                        <div className="cart-item-controls" style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                          {/* Qty */}
                          <div style={{
                            display: "flex", alignItems: "center",
                            border: "2px solid #fce8ed", borderRadius: "50px", overflow: "hidden"
                          }}>
                            <button onClick={() => updateQty(item.id, item.qty - 1)} style={{
                              background: "none", border: "none", cursor: "pointer",
                              width: "32px", height: "32px", fontSize: "1rem",
                              color: "#e8486a", fontWeight: "700",
                              display: "flex", alignItems: "center", justifyContent: "center"
                            }}>−</button>
                            <span style={{ padding: "0 0.6rem", fontWeight: "700", color: "#1a0a0a", fontSize: "0.9rem", minWidth: "24px", textAlign: "center" }}>
                              {item.qty}
                            </span>
                            <button onClick={() => updateQty(item.id, item.qty + 1)} style={{
                              background: "none", border: "none", cursor: "pointer",
                              width: "32px", height: "32px", fontSize: "1rem",
                              color: "#e8486a", fontWeight: "700",
                              display: "flex", alignItems: "center", justifyContent: "center"
                            }}>+</button>
                          </div>
                          {/* Remove */}
                          <button onClick={() => removeFromCart(item.id)} style={{
                            background: "#fff5f5", border: "1px solid #ffcdd2",
                            color: "#e53935", padding: "0.3rem 0.8rem",
                            borderRadius: "50px", cursor: "pointer", fontSize: "0.73rem", fontWeight: "600"
                          }}>🗑️ Remove</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "1.2rem" }}>
                  <Link href="/" style={{ color: "#e8486a", fontWeight: "600", textDecoration: "none", fontSize: "0.85rem" }}>
                    ← Continue Shopping
                  </Link>
                </div>
              </div>

              {/* ── Summary ── */}
              <div className="cart-summary" style={{ position: "sticky", top: "80px" }}>
                <div style={{ background: "white", borderRadius: "20px", padding: "1.5rem", boxShadow: "0 8px 28px rgba(0,0,0,0.09)" }}>
                  <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.3rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "1.2rem" }}>
                    Order Summary
                  </h2>

                  {/* Lines */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "#555" }}>
                      <span>Subtotal ({totalItems} items)</span>
                      <span style={{ fontWeight: "600", color: "#1a0a0a" }}>Rs. {totalPrice.toLocaleString()}</span>
                    </div>
                    {discount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "#4caf50" }}>
                        <span>Discount ({Math.round(discount * 100)}%)</span>
                        <span style={{ fontWeight: "700" }}>− Rs. {discountAmt.toLocaleString()}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "#555" }}>
                      <span>Delivery</span>
                      <span style={{ fontWeight: "600", color: delivery === 0 ? "#4caf50" : "#1a0a0a" }}>
                        {delivery === 0 ? "🎁 FREE" : `Rs. ${delivery}`}
                      </span>
                    </div>
                    {totalPrice < FREE_THRESHOLD && (
                      <div style={{ background: "#fff8e1", borderRadius: "10px", padding: "0.55rem 0.8rem", fontSize: "0.72rem", color: "#f57c00" }}>
                        🚚 Rs. {(FREE_THRESHOLD - totalPrice).toLocaleString()} aur add karo — FREE delivery!
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div style={{ borderTop: "2px dashed #fce8ed", paddingTop: "0.9rem", marginBottom: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "700", color: "#1a0a0a" }}>Total</span>
                    <span style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.5rem", fontWeight: "700", color: "#e8486a" }}>
                      Rs. {grandTotal.toLocaleString()}
                    </span>
                  </div>

                  {/* Coupon */}
                  <div style={{ marginBottom: "1.2rem" }}>
                    <p style={{ fontSize: "0.8rem", fontWeight: "700", color: "#1a0a0a", marginBottom: "0.45rem" }}>🏷️ Coupon Code</p>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <input
                        type="text" value={coupon} onChange={e => setCoupon(e.target.value)}
                        placeholder="e.g. BLOOM10"
                        style={{
                          flex: 1, padding: "0.62rem 0.9rem", borderRadius: "10px",
                          border: "2px solid #fce8ed", fontSize: "0.82rem", outline: "none",
                          fontFamily: "monospace", letterSpacing: "0.5px", minWidth: 0
                        }}
                        onFocus={e => (e.target.style.borderColor = "#e8486a")}
                        onBlur={e => (e.target.style.borderColor = "#fce8ed")}
                      />
                      <button onClick={applyCoupon} style={{
                        background: "linear-gradient(135deg, #e8486a, #c0354f)",
                        color: "white", border: "none", borderRadius: "10px",
                        padding: "0.62rem 0.9rem", cursor: "pointer",
                        fontWeight: "700", fontSize: "0.8rem", whiteSpace: "nowrap"
                      }}>Apply</button>
                    </div>
                    {couponMsg && (
                      <p style={{ fontSize: "0.75rem", marginTop: "0.4rem", color: couponMsg.startsWith("✅") ? "#4caf50" : "#e53935" }}>
                        {couponMsg}
                      </p>
                    )}
                    <p style={{ fontSize: "0.68rem", color: "#bbb", marginTop: "0.3rem" }}>Try: BLOOM10 · GIFT20 · FIRST15</p>
                  </div>

                  {/* Buttons */}
                  <button onClick={() => { clearCart(); setPlaced(true); }} style={{
                    width: "100%", padding: "0.95rem",
                    background: "linear-gradient(135deg, #e8486a, #c0354f)",
                    color: "white", border: "none", borderRadius: "50px",
                    fontWeight: "800", fontSize: "0.95rem", cursor: "pointer",
                    boxShadow: "0 7px 22px rgba(232,72,106,0.4)", marginBottom: "0.7rem"
                  }}>
                    🎁 Place Order — Rs. {grandTotal.toLocaleString()}
                  </button>

                  <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" style={{
                    display: "block", textAlign: "center", padding: "0.82rem",
                    background: "linear-gradient(135deg, #25d366, #128c7e)",
                    color: "white", borderRadius: "50px", fontWeight: "700",
                    textDecoration: "none", fontSize: "0.88rem", marginBottom: "1rem"
                  }}>💬 Order via WhatsApp</a>

                  {/* Trust */}
                  <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", paddingTop: "0.7rem", borderTop: "1px solid #fce8ed" }}>
                    {["🔒 Secure", "🚚 Fast", "✅ Authentic"].map(t => (
                      <span key={t} style={{ fontSize: "0.7rem", color: "#aaa", fontWeight: "600" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
