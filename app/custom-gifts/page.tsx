"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const giftTypes = [
  { emoji: "🎂", label: "Custom Cake", desc: "Name/photo cake" },
  { emoji: "☕", label: "Photo Mug", desc: "Personalized mug" },
  { emoji: "🖼️", label: "Photo Frame", desc: "Custom photo frame" },
  { emoji: "📦", label: "Gift Basket", desc: "Custom hamper" },
  { emoji: "🎀", label: "Gift Box", desc: "Personalised box" },
  { emoji: "🌹", label: "Rose Combo", desc: "Roses + custom item" },
];

const occasions = [
  "Birthday 🎂", "Wedding 💍", "Anniversary 💑", "Valentine's Day 💝",
  "Graduation 🎓", "Eid 🌙", "Baby Shower 👶", "Corporate Gift 💼",
];

export default function CustomGiftsPage() {
  const [selectedGift, setSelectedGift] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "", budget: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, #e8f5e9 0%, #f3e5f5 50%, #fff8f5 100%)",
            padding: "4rem 1.5rem",
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: "4rem", display: "block", marginBottom: "1rem" }}>🎁</span>
          <h1
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: "700",
              color: "#2d1a1a",
              marginBottom: "1rem",
            }}
          >
            Custom Gift Orders
          </h1>
          <p style={{ color: "#7a5560", fontSize: "1.05rem", lineHeight: "1.7", maxWidth: "600px", margin: "0 auto" }}>
            Jo bhi aap sochen — hum banayenge. Personalized gifts jo dil ko chu jaein. Simply form fill karein aur hum aapse contact karenge.
          </p>
        </section>

        {/* Form Section */}
        <section style={{ padding: "4rem 1.5rem", background: "#fff8f5" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            {!submitted ? (
              <div
                style={{
                  background: "white",
                  borderRadius: "24px",
                  padding: "3rem",
                  boxShadow: "0 10px 40px rgba(232,72,106,0.1)",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "1.8rem",
                    fontWeight: "700",
                    color: "#2d1a1a",
                    marginBottom: "0.5rem",
                  }}
                >
                  Tell Us About Your Gift 🎨
                </h2>
                <p style={{ color: "#7a5560", marginBottom: "2rem" }}>
                  Apna idea share karein — hum perfect gift banayenge!
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Gift Type */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <label style={{ fontWeight: "600", color: "#2d1a1a", fontSize: "0.95rem", display: "block", marginBottom: "0.8rem" }}>
                      Gift Type Choose Karein *
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: "0.75rem" }}>
                      {giftTypes.map((g) => (
                        <div
                          key={g.label}
                          onClick={() => setSelectedGift(g.label)}
                          style={{
                            border: selectedGift === g.label ? "2px solid #e8486a" : "2px solid #f0e0e5",
                            background: selectedGift === g.label ? "#fff0f3" : "white",
                            borderRadius: "12px",
                            padding: "0.8rem 0.5rem",
                            textAlign: "center",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          <div style={{ fontSize: "1.8rem", marginBottom: "0.3rem" }}>{g.emoji}</div>
                          <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "#2d1a1a" }}>{g.label}</div>
                          <div style={{ fontSize: "0.65rem", color: "#7a5560" }}>{g.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Occasion */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <label style={{ fontWeight: "600", color: "#2d1a1a", fontSize: "0.95rem", display: "block", marginBottom: "0.8rem" }}>
                      Occasion *
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {occasions.map((o) => (
                        <button
                          type="button"
                          key={o}
                          onClick={() => setSelectedOccasion(o)}
                          style={{
                            padding: "0.4rem 1rem",
                            borderRadius: "50px",
                            border: selectedOccasion === o ? "none" : "2px solid #f0e0e5",
                            background: selectedOccasion === o ? "linear-gradient(135deg, #e8486a, #c0354f)" : "white",
                            color: selectedOccasion === o ? "white" : "#7a5560",
                            fontSize: "0.82rem",
                            fontWeight: "500",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                        Aapka Naam *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          border: "2px solid #f0e0e5",
                          borderRadius: "10px",
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#e8486a")}
                        onBlur={(e) => (e.target.style.borderColor = "#f0e0e5")}
                      />
                    </div>
                    <div>
                      <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                        Phone/WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="03XX XXXXXXX"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          border: "2px solid #f0e0e5",
                          borderRadius: "10px",
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#e8486a")}
                        onBlur={(e) => (e.target.style.borderColor = "#f0e0e5")}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                      Budget Range
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        border: "2px solid #f0e0e5",
                        borderRadius: "10px",
                        fontSize: "0.9rem",
                        outline: "none",
                        background: "white",
                      }}
                    >
                      <option value="">Budget select karein</option>
                      <option>Rs. 1,000 – 2,000</option>
                      <option>Rs. 2,000 – 5,000</option>
                      <option>Rs. 5,000 – 10,000</option>
                      <option>Rs. 10,000+</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "2rem" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                      Gift Idea / Special Message *
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Apna gift idea batain, special instructions, ya koi message jo add karna ho..."
                      rows={4}
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        border: "2px solid #f0e0e5",
                        borderRadius: "10px",
                        fontSize: "0.9rem",
                        outline: "none",
                        resize: "vertical",
                        fontFamily: "inherit",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#e8486a")}
                      onBlur={(e) => (e.target.style.borderColor = "#f0e0e5")}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: "100%", fontSize: "1rem", padding: "1rem" }}>
                    🎁 Submit Custom Order Request
                  </button>
                </form>
              </div>
            ) : (
              <div
                style={{
                  background: "white",
                  borderRadius: "24px",
                  padding: "4rem 3rem",
                  textAlign: "center",
                  boxShadow: "0 10px 40px rgba(232,72,106,0.1)",
                }}
              >
                <div style={{ fontSize: "5rem", marginBottom: "1.5rem" }}>🎉</div>
                <h2
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "2rem",
                    fontWeight: "700",
                    color: "#2d1a1a",
                    marginBottom: "1rem",
                  }}
                >
                  Order Request Received!
                </h2>
                <p style={{ color: "#7a5560", fontSize: "1rem", lineHeight: "1.7", marginBottom: "2rem" }}>
                  Shukriya! Hamare team member 30 minutes mein WhatsApp ya phone pe aapse contact karenge aur aapka custom gift confirm karenge.
                </p>
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: "1rem" }}
                >
                  💬 WhatsApp Pe Direct Baat Karein
                </a>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
