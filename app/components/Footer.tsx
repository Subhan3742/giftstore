"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #2d1a1a 0%, #1a0f0f 100%)",
        color: "#f5d9de",
        padding: "4rem 1.5rem 2rem",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2.5rem",
          marginBottom: "3rem",
        }}
      >
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <span style={{ fontSize: "2rem" }}>🌹</span>
            <span
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: "700",
                background: "linear-gradient(135deg, #e8486a, #c9a96e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BloomGifts
            </span>
          </div>
          <p style={{ fontSize: "0.88rem", lineHeight: "1.7", color: "#c9a0a8", marginBottom: "1.2rem" }}>
            Har khushi ko khas banao. Premium roses, chocolate boxes, aur custom gifts — sabke liye, har occasion par.
          </p>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {["📘", "📷", "🐦", "▶️"].map((icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: "36px",
                  height: "36px",
                  background: "rgba(232,72,106,0.15)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "rgba(232,72,106,0.4)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "rgba(232,72,106,0.15)")
                }
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "1.1rem",
              color: "#e8486a",
              marginBottom: "1rem",
              fontWeight: "600",
            }}
          >
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              { label: "Home", href: "/" },
              { label: "Rose Bouquets", href: "/roses" },
              { label: "Chocolate Boxes", href: "/chocolates" },
              { label: "Custom Gifts", href: "/custom-gifts" },
              { label: "About Us", href: "/about" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    color: "#c9a0a8",
                    textDecoration: "none",
                    fontSize: "0.88rem",
                    transition: "color 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#e8486a")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#c9a0a8")
                  }
                >
                  <span style={{ color: "#e8486a" }}>›</span> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "1.1rem",
              color: "#e8486a",
              marginBottom: "1rem",
              fontWeight: "600",
            }}
          >
            Gift Categories
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              "💐 Wedding Gifts",
              "🎂 Birthday Gifts",
              "💑 Valentine Gifts",
              "🎓 Graduation Gifts",
              "💼 Corporate Gifts",
              "🍫 Chocolate Hampers",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  style={{
                    color: "#c9a0a8",
                    textDecoration: "none",
                    fontSize: "0.88rem",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#e8486a")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#c9a0a8")
                  }
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "1.1rem",
              color: "#e8486a",
              marginBottom: "1rem",
              fontWeight: "600",
            }}
          >
            Contact Us
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              { icon: "📍", text: "Lahore, Pakistan" },
              { icon: "📞", text: "+92 300 1234567" },
              { icon: "✉️", text: "hello@bloomgifts.pk" },
              { icon: "⏰", text: "Mon–Sat: 9am – 9pm" },
            ].map((item) => (
              <div key={item.icon} style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start" }}>
                <span>{item.icon}</span>
                <span style={{ color: "#c9a0a8", fontSize: "0.88rem" }}>{item.text}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "1.2rem",
              padding: "0.7rem 1rem",
              background: "rgba(232,72,106,0.1)",
              borderRadius: "8px",
              border: "1px solid rgba(232,72,106,0.2)",
            }}
          >
            <p style={{ fontSize: "0.8rem", color: "#e8486a", fontWeight: "600" }}>
              🚚 Same-Day Delivery Available!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p style={{ color: "#7a5560", fontSize: "0.82rem" }}>
          © 2025 BloomGifts. All rights reserved. Made with 🌹 in Pakistan
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                color: "#7a5560",
                textDecoration: "none",
                fontSize: "0.82rem",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#e8486a")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#7a5560")
              }
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
