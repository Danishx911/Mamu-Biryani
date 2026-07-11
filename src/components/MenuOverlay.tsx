"use client";

import { useEffect } from "react";

const biryaniItems = [
  { img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600", name: "Karachi Special Chicken Biryani", price: "Rs. 350+", desc: "Long-grain basmati with authentic Karachi spices and tender chicken — our most-loved dish." },
  { img: "/images/img_005.png", name: "Double Masala Biryani",      price: "Rs. 420+", desc: "Extra spicy Karachi masala with layered basmati — for the bold biryani lover." },
  { img: "/images/img_006.png", name: "Beef Biryani",               price: "Rs. 450+", desc: "Slow-cooked beef chunks with aromatic spices and dum-sealed basmati rice." },
  { img: "/images/img_007.png", name: "Mutton Biryani",             price: "Rs. 420+", desc: "Tender mutton layered with aromatic basmati rice, slow-cooked in our secret spice blend." },
  { img: "/images/biryani.png", name: "Chicken Pulao",              price: "Rs. 450+", desc: "Fragrant long-grain rice slow-cooked with tender chicken, whole spices, and a rich yakhni broth." },
  { img: "/images/img_009.png", name: "Vegetable Biryani",          price: "Rs. 280+", desc: "Fresh seasonal vegetables layered with aromatic rice and our signature Karachi spice blend." },
];

const sideItems = [
  { img: "/images/img_010.png", name: "Zeera Raita",           price: "Rs. 50+",  desc: "Cool cumin-spiced yoghurt — the classic companion to every biryani plate." },
  { img: "/images/img_011.png", name: "Fresh Vegetable Salad", price: "Rs. 60+",  desc: "Crisp, fresh-cut vegetables with a light chaat masala dressing." },
  { img: "/images/img_012.png", name: "Cold Drinks",           price: "Rs. 80+",  desc: "Chilled soft drinks and bottled water to complete your meal." },
];

function orderOnWhatsApp(name: string) {
  const num = "923319992356";
  const msg = encodeURIComponent(`Hello! I'd like to order: ${name}`);
  window.open(`https://wa.me/${num}?text=${msg}`, "_blank");
}

function MenuCard({ img, name, price, desc }: { img: string; name: string; price: string; desc: string }) {
  return (
    <article style={{
      background: "#fff",
      borderRadius: 8,
      overflow: "hidden",
      boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
      border: "3px solid transparent",
      transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
    }}
      onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = "#c8873a"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
      onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = "transparent"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
    >
      <div style={{ height: 200, overflow: "hidden" }}>
        <img src={img} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s" }}
          onMouseOver={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.1)"}
          onMouseOut={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
        />
      </div>
      <div style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, color: "#2c1a0e", lineHeight: 1.3, margin: 0 }}>{name}</h3>
          <span style={{ color: "#c8873a", fontWeight: 700, whiteSpace: "nowrap", fontFamily: "'Poppins',sans-serif" }}>{price}</span>
        </div>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#6b4f35", marginBottom: 16, lineHeight: 1.6 }}>{desc}</p>
        <button
          onClick={() => orderOnWhatsApp(name)}
          style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#2c1a0e", borderBottom: "2px solid #c8873a", paddingBottom: 2, transition: "color 0.2s" }}
          onMouseOver={e => (e.currentTarget as HTMLElement).style.color = "#c8873a"}
          onMouseOut={e => (e.currentTarget as HTMLElement).style.color = "#2c1a0e"}
        >Order Now</button>
      </div>
    </article>
  );
}

export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {

  // lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 8000,
      background: "#faf8f4",
      overflowY: "auto",
      animation: "menuSlideIn 0.45s cubic-bezier(0.4,0,0.2,1) forwards",
    }}>
      <style>{`
        @keyframes menuSlideIn { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @media (max-width: 480px) {
          .menu-overlay-container {
            padding: 60px 16px 80px !important;
          }
        }
      `}</style>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: "fixed", top: 20, right: 20, zIndex: 8100,
          width: 48, height: 48, borderRadius: "50%",
          background: "#2c1a0e", border: "none", color: "#faf8f4",
          fontSize: "1.4rem", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)", transition: "background 0.2s",
        }}
        onMouseOver={e => (e.currentTarget as HTMLElement).style.background = "#c8873a"}
        onMouseOut={e => (e.currentTarget as HTMLElement).style.background = "#2c1a0e"}
        aria-label="Close menu"
      >✕</button>

      <div className="menu-overlay-container" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 120px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "#c8873a", marginBottom: 12 }}>What We Serve</p>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700, color: "#2c1a0e", marginBottom: 16 }}>Our Signature Menu</h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 1, background: "#c8873a", opacity: 0.6 }} />
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#c8873a" }} />
            <div style={{ width: 40, height: 1, background: "#c8873a", opacity: 0.6 }} />
          </div>
          <p style={{ fontFamily: "'Poppins',sans-serif", color: "#6b4f35", maxWidth: 480, margin: "0 auto" }}>Authentic Karachi flavours, slow-cooked with love and served fresh daily in Township, Lahore.</p>
        </div>

        {/* Biryani category */}
        <div style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", fontWeight: 700, color: "#2c1a0e", display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span style={{ color: "#c8873a" }}>🍛</span> Biryani
            <span style={{ flex: 1, height: 1, background: "#e2d4c0" }} />
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 24 }}>
            {biryaniItems.map(item => <MenuCard key={item.name} {...item} />)}
          </div>
        </div>

        {/* Sides category */}
        <div style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", fontWeight: 700, color: "#2c1a0e", display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span style={{ color: "#c8873a" }}>🥗</span> Sides & Extras
            <span style={{ flex: 1, height: 1, background: "#e2d4c0" }} />
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 24 }}>
            {sideItems.map(item => <MenuCard key={item.name} {...item} />)}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", padding: "40px 24px", background: "#2c1a0e", borderRadius: 16 }}>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.5rem", fontWeight: 700, color: "#fdf4e3", marginBottom: 8 }}>Ready to Order?</p>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(253,244,227,0.6)", marginBottom: 24 }}>Call us or visit us in Township, Lahore</p>
          <a
            href="tel:03319992356"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#f59e0b", color: "#1c1917",
              padding: "16px 32px", fontWeight: 700,
              borderRadius: 12, textDecoration: "none",
              fontFamily: "'Poppins',sans-serif",
              transition: "background 0.2s",
            }}
          >☎ Call: 0331 9992356</a>
        </div>

      </div>
    </div>
  );
}
