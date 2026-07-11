"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuCategories = [
  {
    icon: "🍛",
    title: "Biryani",
    items: [
      { name: "Karachi Special Chicken Biryani", price: "Rs. 350+", desc: "Long-grain basmati with authentic Karachi spices and tender chicken — our most-loved dish." },
      { name: "Double Masala Biryani",           price: "Rs. 420+", desc: "Extra spicy Karachi masala with layered basmati — for the bold biryani lover." },
      { name: "Beef Biryani",                    price: "Rs. 450+", desc: "Slow-cooked beef chunks with aromatic spices and dum-sealed basmati rice." },
      { name: "Mutton Biryani",                  price: "Rs. 420+", desc: "Tender mutton layered with aromatic basmati, slow-cooked to perfection." },
      { name: "Fish Biryani",                    price: "Rs. 450+", desc: "Fresh fish marinated in spices, layered with aromatic basmati rice." },
    ],
  },
  {
    icon: "🥗",
    title: "Sides & Extras",
    items: [
      { name: "Zeera Raita",          price: "Rs. 50+",  desc: "Cool, creamy yogurt raita with cumin — the perfect companion." },
      { name: "Fresh Vegetable Salad", price: "Rs. 50+",  desc: "Crisp mixed greens, cucumber, tomato, and onion with lemon dressing." },
      { name: "Mango Pickle",          price: "Rs. 30+",  desc: "Spicy, tangy mango achar for every bite." },
      { name: "Gulab Jamun",           price: "Rs. 60+",  desc: "Soft, spongy milk solids in rose-flavored sugar syrup." },
    ],
  },
  {
    icon: "🥤",
    title: "Beverages",
    items: [
      { name: "Mango Lassi",   price: "Rs. 120+", desc: "Refreshing yogurt drink with fresh mango puree." },
      { name: "Rooh Afza",     price: "Rs. 70+",  desc: "Traditional sweet rose-flavored drink served chilled." },
      { name: "Fresh Lemonade", price: "Rs. 80+",  desc: "Freshly squeezed lemon juice with mint and salt." },
    ],
  },
];

export default function MenuPage({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  function whatsapp(product: string) {
    const msg = encodeURIComponent(`Hi, I'd like to order: ${product}`);
    window.open(`https://wa.me/923319992356?text=${msg}`, "_blank");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "#121118", zIndex: 8000, overflowY: "auto",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "fixed", top: 20, right: 20, zIndex: 8100,
              width: 48, height: 48, borderRadius: "50%",
              background: "#f6a51a", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.4rem", color: "#1c1a24", fontWeight: 700,
            }}
            aria-label="Close menu"
          >
            ✕
          </button>

          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 60px" }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#f6a51a", marginBottom: 12 }}>
                What We Serve
              </p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 700, color: "#ffffff", marginBottom: 16 }}>
                Our Signature Menu
              </h2>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                <div style={{ width: 40, height: 1, background: "#f6a51a", opacity: 0.4 }} />
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f6a51a" }} />
                <div style={{ width: 40, height: 1, background: "#f6a51a", opacity: 0.4 }} />
              </div>
            </div>

            {/* Categories */}
            {menuCategories.map((cat) => (
              <div key={cat.title} style={{ marginBottom: 56 }}>
                {/* Category heading */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28, borderBottom: "1px solid rgba(246,165,26,0.15)", paddingBottom: 14 }}>
                  <span style={{ fontSize: "1.6rem" }}>{cat.icon}</span>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                    {cat.title}
                  </h3>
                </div>

                {/* Items grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
                  {cat.items.map((item) => (
                    <motion.article
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        background: "#17151f", borderRadius: 12,
                        padding: "22px 22px 18px",
                        borderBottom: "3px solid transparent",
                        transition: "border-color 0.3s, transform 0.3s",
                        cursor: "pointer",
                      }}
                      whileHover={{ borderColor: "#f6a51a", y: -4 }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1rem", fontWeight: 700, color: "#ffffff", margin: 0, maxWidth: "65%" }}>
                          {item.name}
                        </h4>
                        <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "#f6a51a", whiteSpace: "nowrap" }}>
                          {item.price}
                        </span>
                      </div>
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#a9a7b3", lineHeight: 1.6, marginBottom: 16 }}>
                        {item.desc}
                      </p>
                      <button
                        onClick={() => whatsapp(item.name)}
                        style={{
                          background: "none", border: "none", cursor: "pointer", padding: 0,
                          fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700,
                          letterSpacing: "0.12em", textTransform: "uppercase", color: "#ffffff",
                          borderBottom: "2px solid #f6a51a", paddingBottom: 2,
                        }}
                      >
                        Order Now
                      </button>
                    </motion.article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
