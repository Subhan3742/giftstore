"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section style={{
      padding: "3.5rem 1.5rem",
      background: "linear-gradient(135deg, #e8486a 0%, #c0354f 55%, #9a1a35 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: "-50px", left: "-50px", fontSize: "10rem", opacity: 0.05, userSelect: "none", pointerEvents: "none" }}>🌹</div>
      <div style={{ position: "absolute", bottom: "-30px", right: "-30px", fontSize: "8rem", opacity: 0.05, userSelect: "none", pointerEvents: "none" }}>🍫</div>

      <div style={{ maxWidth: "540px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <span style={{ fontSize: "2.2rem", display: "block", marginBottom: "0.8rem" }}>🎁</span>
        <h2 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
          fontWeight: "700", color: "white", marginBottom: "0.7rem"
        }}>
          Get 10% Off Your First Order!
        </h2>
        <p style={{ color: "rgba(255,255,255,0.82)", marginBottom: "1.8rem", fontSize: "0.92rem", lineHeight: "1.65" }}>
          Newsletter subscribe karein — exclusive deals, new arrivals & special offers sabse pehle paein.
        </p>

        {!submitted ? (
          <form onSubmit={e => { e.preventDefault(); if (email) { setSubmitted(true); setEmail(""); } }}
            className="nl-form" style={{ display: "flex", gap: "0.5rem", maxWidth: "440px", margin: "0 auto" }}>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Apna email enter karein..." required
              style={{
                flex: 1, padding: "0.85rem 1.1rem", borderRadius: "50px",
                border: "none", fontSize: "0.88rem", outline: "none",
                background: "rgba(255,255,255,0.95)", color: "#1a0a0a",
                minWidth: 0,
              }}
            />
            <button type="submit" style={{
              padding: "0.85rem 1.5rem", borderRadius: "50px", border: "none",
              background: "#1a0a0a", color: "white", fontWeight: "700",
              fontSize: "0.85rem", cursor: "pointer", whiteSpace: "nowrap",
            }}>Subscribe 🌹</button>
          </form>
        ) : (
          <div style={{
            background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.35)",
            borderRadius: "14px", padding: "1.2rem", color: "white", fontSize: "0.95rem"
          }}>
            🎉 Shukriya! 10% discount code aapki email pe bhej diya!
          </div>
        )}
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.72rem", marginTop: "0.9rem" }}>
          Koi spam nahi. Kabhi bhi unsubscribe kar saktay hain.
        </p>
      </div>
    </section>
  );
}
