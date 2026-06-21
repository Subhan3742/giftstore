import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, #2d1a1a 0%, #4a1a2a 100%)",
            padding: "5rem 1.5rem",
            textAlign: "center",
            color: "white",
          }}
        >
          <span style={{ fontSize: "4rem", display: "block", marginBottom: "1.5rem" }}>🌹</span>
          <h1
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: "700",
              marginBottom: "1rem",
            }}
          >
            Our Story
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "1.1rem",
              lineHeight: "1.8",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Hum sirf gifts nahi dete — hum feelings deliver karte hain. Har rose mein mohabbat hai, har chocolate mein khushi, har gift mein ek yaad.
          </p>
        </section>

        {/* Story Section */}
        <section style={{ padding: "5rem 1.5rem", background: "white" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "center",
              }}
              className="about-grid"
            >
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "2.2rem",
                    fontWeight: "700",
                    color: "#2d1a1a",
                    marginBottom: "1.2rem",
                    lineHeight: "1.3",
                  }}
                >
                  Khushiyon Ka
                  <br />
                  <span
                    style={{
                      background: "linear-gradient(135deg, #e8486a, #c9a96e)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Silsila
                  </span>
                </h2>
                <p style={{ color: "#7a5560", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "1rem" }}>
                  BloomGifts ki shuruat 2020 mein Lahore se hui. Ek choti si dukaan se jo sirf roses bechti thi, aaj hum Pakistan bhar mein gifts deliver karte hain.
                </p>
                <p style={{ color: "#7a5560", fontSize: "0.95rem", lineHeight: "1.8", marginBottom: "1rem" }}>
                  Hamare founder ka manna hai ke har gift mein ek kahani hoti hai — ek feeling hoti hai. Isiliye hum har order ko dil se banate hain.
                </p>
                <p style={{ color: "#7a5560", fontSize: "0.95rem", lineHeight: "1.8" }}>
                  5000+ customers ki khushiyan hamare kaam ki sabse badi reward hain.
                </p>
              </div>

              <div
                style={{
                  background: "linear-gradient(135deg, #fff0f3, #faebd7)",
                  borderRadius: "24px",
                  padding: "3rem",
                  textAlign: "center",
                  fontSize: "8rem",
                }}
              >
                🌹
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section style={{ padding: "4rem 1.5rem", background: "#fff8f5" }}>
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "2rem",
                fontWeight: "700",
                color: "#2d1a1a",
                textAlign: "center",
                marginBottom: "3rem",
              }}
            >
              Hamare <span style={{ background: "linear-gradient(135deg, #e8486a, #c9a96e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Values</span>
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {[
                { icon: "💝", title: "Love in Every Gift", desc: "Har gift hamare dil se banaya jata hai" },
                { icon: "✨", title: "Quality First", desc: "Sirf premium quality products" },
                { icon: "🚚", title: "Reliable Delivery", desc: "Time pe delivery — hamesha" },
                { icon: "🤝", title: "Customer First", desc: "Aapki satisfaction hamare liye sab se zyada zaroori hai" },
              ].map((v) => (
                <div
                  key={v.title}
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "2rem",
                    textAlign: "center",
                    boxShadow: "0 4px 16px rgba(232,72,106,0.07)",
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.8rem" }}>{v.icon}</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "1.05rem",
                      fontWeight: "700",
                      color: "#2d1a1a",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {v.title}
                  </h3>
                  <p style={{ color: "#7a5560", fontSize: "0.85rem", lineHeight: "1.6" }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "4rem 1.5rem",
            background: "linear-gradient(135deg, #e8486a, #c0354f)",
            textAlign: "center",
            color: "white",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "2rem",
              fontWeight: "700",
              marginBottom: "1rem",
            }}
          >
            Ready to Send Some Love?
          </h2>
          <p style={{ marginBottom: "2rem", opacity: 0.9, fontSize: "1rem" }}>
            Abhi order karein aur apne khaas logon ko khush karein 🌹
          </p>
          <Link
            href="/order"
            style={{
              background: "white",
              color: "#e8486a",
              padding: "0.9rem 2.5rem",
              borderRadius: "50px",
              fontWeight: "700",
              fontSize: "1rem",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            🎁 Order Now
          </Link>
        </section>
      </main>
      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
