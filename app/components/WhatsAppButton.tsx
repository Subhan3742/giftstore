"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923001234567?text=Hello! I want to order a gift from BloomGifts 🌹"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 80px)",
        right: "1.2rem",
        width: "54px",
        height: "54px",
        background: "linear-gradient(135deg, #25d366, #128c7e)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.8rem",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        zIndex: 999,
        transition: "transform 0.3s, box-shadow 0.3s",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "scale(1.1)";
        el.style.boxShadow = "0 8px 30px rgba(37,211,102,0.5)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "scale(1)";
        el.style.boxShadow = "0 4px 20px rgba(37,211,102,0.4)";
      }}
    >
      💬
    </a>
  );
}
