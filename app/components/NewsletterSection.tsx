"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section
      style={{
        padding: "4rem 1.5rem",
        background: "linear-gradient(135deg, #e8486a 0%, #c0354f 50%, #9a1a35 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative */}
      <div style={{ position: "absolute", top: "-60px", left: "-60px", fontSize: "12rem", opacity: 0.06, userSelect: "none" }}>
        🌹
      </div>
      <div style={{ position: "absolute", bottom: "-40px", right: "-40px", fontSize: "10rem", opacity: 0.06, userSelect: "none" }}>
        🍫
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "1rem" }}>🎁</span>
        <h2
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            fontWeight: "700",
            color: "white",
            marginBottom: "0.8rem",
          }}
        >
          Get 10% Off Your First Order!
        </h2>
        <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "2rem", fontSize: "1rem", lineHeight: "1.6" }}>
          Newsletter subscribe karein aur exclusive deals, new arrivals aur special offers sabse pehle paein.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "0.5rem",
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Apna email enter karein..."
              required
              style={{
                flex: 1,
                padding: "0.9rem 1.2rem",
                borderRadius: "50px",
                border: "none",
                fontSize: "0.9rem",
                outline: "none",
                background: "rgba(255,255,255,0.95)",
                color: "#2d1a1a",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "0.9rem 1.8rem",
                borderRadius: "50px",
                border: "none",
                background: "#2d1a1a",
                color: "white",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              Subscribe 🌹
            </button>
          </form>
        ) : (
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: "15px",
              padding: "1.5rem",
              color: "white",
              fontSize: "1rem",
            }}
          >
            🎉 Shukriya! Aapka 10% discount code email ho gaya hai!
          </div>
        )}

        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.78rem", marginTop: "1rem" }}>
          Koi spam nahi. Kabhi bhi unsubscribe kar saktay hain.
        </p>
      </div>
    </section>
  );
}
