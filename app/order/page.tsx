"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  { id: 1, emoji: "🌹", name: "Red Rose Bouquet (12pcs)", price: 1200, category: "Roses" },
  { id: 2, emoji: "🌸", name: "Pink Rose Bouquet (12pcs)", price: 1100, category: "Roses" },
  { id: 3, emoji: "🍫", name: "Ferrero Rocher Box (24pcs)", price: 2500, category: "Chocolates" },
  { id: 4, emoji: "🍬", name: "Lindt Assorted Box", price: 3200, category: "Chocolates" },
  { id: 5, emoji: "💝", name: "Valentine Combo (Roses+Choc)", price: 3500, category: "Combo" },
  { id: 6, emoji: "🎀", name: "Custom Gift Box", price: 2000, category: "Custom" },
];

export default function OrderPage() {
  const [selected, setSelected] = useState<number[]>([]);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", phone: "", address: "", city: "", date: "", message: "",
  });
  const [placed, setPlaced] = useState(false);

  const toggleProduct = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const total = products
    .filter((p) => selected.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
  };

  if (placed) {
    return (
      <>
        <Navbar />
        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#fff8f5",
            padding: "2rem",
          }}
        >
          <div style={{ textAlign: "center", maxWidth: "500px" }}>
            <div style={{ fontSize: "6rem", marginBottom: "1.5rem" }}>🎉</div>
            <h1
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "#2d1a1a",
                marginBottom: "1rem",
              }}
            >
              Order Placed! 🌹
            </h1>
            <p style={{ color: "#7a5560", fontSize: "1rem", lineHeight: "1.7", marginBottom: "1.5rem" }}>
              Shukriya <strong>{form.name}</strong>! Aapka order confirm ho gaya. Hum jald hi aapse WhatsApp pe contact karenge delivery details k liye.
            </p>
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                marginBottom: "2rem",
                boxShadow: "0 4px 20px rgba(232,72,106,0.08)",
              }}
            >
              <p style={{ fontWeight: "600", color: "#2d1a1a", marginBottom: "0.5rem" }}>Order Summary</p>
              <p style={{ color: "#7a5560", fontSize: "0.9rem" }}>
                Total: <strong style={{ color: "#e8486a" }}>Rs. {total.toLocaleString()}</strong>
              </p>
              <p style={{ color: "#7a5560", fontSize: "0.9rem" }}>
                Delivery to: <strong>{form.city}</strong>
              </p>
            </div>
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              💬 Track on WhatsApp
            </a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "#fff8f5", minHeight: "80vh", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#2d1a1a",
              marginBottom: "0.5rem",
              textAlign: "center",
            }}
          >
            Place Your Order 🎁
          </h1>
          <p style={{ textAlign: "center", color: "#7a5560", marginBottom: "2.5rem" }}>
            Products choose karein, details bharein, aur hum deliver kar denge!
          </p>

          {/* Steps */}
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            {[{ n: 1, label: "Products" }, { n: 2, label: "Details" }].map((s) => (
              <div key={s.n} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: step >= s.n ? "linear-gradient(135deg, #e8486a, #c0354f)" : "#f0e0e5",
                    color: step >= s.n ? "white" : "#7a5560",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "700",
                    fontSize: "0.85rem",
                  }}
                >
                  {s.n}
                </div>
                <span style={{ fontWeight: "600", color: step >= s.n ? "#e8486a" : "#7a5560", fontSize: "0.9rem" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1.4rem",
                  fontWeight: "700",
                  color: "#2d1a1a",
                  marginBottom: "1.5rem",
                }}
              >
                Products Select Karein
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
                {products.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => toggleProduct(p.id)}
                    style={{
                      background: "white",
                      borderRadius: "16px",
                      padding: "1.2rem",
                      border: selected.includes(p.id) ? "2px solid #e8486a" : "2px solid #f0e0e5",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      transition: "all 0.2s",
                      boxShadow: selected.includes(p.id) ? "0 4px 16px rgba(232,72,106,0.15)" : "none",
                    }}
                  >
                    <div style={{ fontSize: "2.5rem" }}>{p.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: "700", color: "#2d1a1a", fontSize: "0.88rem" }}>{p.name}</div>
                      <div style={{ color: "#e8486a", fontWeight: "700", fontSize: "0.9rem" }}>
                        Rs. {p.price.toLocaleString()}
                      </div>
                    </div>
                    <div
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        border: "2px solid #e8486a",
                        background: selected.includes(p.id) ? "#e8486a" : "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "0.75rem",
                      }}
                    >
                      {selected.includes(p.id) ? "✓" : ""}
                    </div>
                  </div>
                ))}
              </div>

              {selected.length > 0 && (
                <div
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "1.5rem",
                    marginBottom: "1.5rem",
                    border: "2px solid #fce8ed",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "600", color: "#2d1a1a" }}>
                      {selected.length} item(s) selected
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-playfair), Georgia, serif",
                        fontSize: "1.3rem",
                        fontWeight: "700",
                        color: "#e8486a",
                      }}
                    >
                      Total: Rs. {total.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={() => selected.length > 0 && setStep(2)}
                className="btn-primary"
                style={{
                  fontSize: "1rem",
                  padding: "0.9rem 2.5rem",
                  opacity: selected.length === 0 ? 0.5 : 1,
                }}
              >
                Continue → Details
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleOrder}>
              <h2
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1.4rem",
                  fontWeight: "700",
                  color: "#2d1a1a",
                  marginBottom: "1.5rem",
                }}
              >
                Delivery Details
              </h2>
              <div
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "2rem",
                  boxShadow: "0 4px 20px rgba(232,72,106,0.07)",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  {[
                    { key: "name", label: "Aapka Naam *", placeholder: "Full name", type: "text" },
                    { key: "phone", label: "Phone/WhatsApp *", placeholder: "03XX XXXXXXX", type: "tel" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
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
                  ))}
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Street address, area..."
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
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

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                      City *
                    </label>
                    <select
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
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
                      <option value="">Select city</option>
                      <option>Lahore</option>
                      <option>Karachi</option>
                      <option>Islamabad</option>
                      <option>Rawalpindi</option>
                      <option>Faisalabad</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                      Delivery Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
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

                <div style={{ marginBottom: "2rem" }}>
                  <label style={{ fontWeight: "600", fontSize: "0.88rem", color: "#2d1a1a", display: "block", marginBottom: "0.4rem" }}>
                    Special Message (Optional)
                  </label>
                  <textarea
                    placeholder="Gift card pe likhne wala koi message..."
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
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

                {/* Order total */}
                <div
                  style={{
                    background: "#fff0f3",
                    borderRadius: "12px",
                    padding: "1rem 1.5rem",
                    marginBottom: "1.5rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontWeight: "600", color: "#2d1a1a" }}>Order Total</span>
                  <span
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "1.5rem",
                      fontWeight: "700",
                      color: "#e8486a",
                    }}
                  >
                    Rs. {total.toLocaleString()}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-outline"
                    style={{ fontSize: "0.9rem" }}
                  >
                    ← Back
                  </button>
                  <button type="submit" className="btn-primary" style={{ fontSize: "1rem", flex: 1 }}>
                    🎁 Confirm Order (Rs. {total.toLocaleString()})
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
