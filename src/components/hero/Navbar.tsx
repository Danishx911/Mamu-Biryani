"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Y = "#f6a51a";
const DIM = "#a9a7b3";

export default function Navbar({ onMenuOpen }: { onMenuOpen: () => void }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <nav className="vs-nav" style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Brand */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div style={{ fontFamily: "'Pacifico',cursive", color: Y, fontSize: 28, lineHeight: 0.9 }}>Mamu</div>
          <div style={{ fontWeight: 800, letterSpacing: 2, fontSize: 18, color: "#fff" }}>BIRYANI</div>
        </motion.div>

        {/* Desktop links */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ display: "flex", gap: 44, listStyle: "none" }} className="vs-nav-links">
          {[
            { label: "Our Story", href: "#about" },
            { label: "Menu",      href: "#", onClick: (e: React.MouseEvent) => { e.preventDefault(); onMenuOpen(); } },
            { label: "Location",  href: "#contact" },
          ].map(link => (
            <a key={link.label} href={link.href}
               onClick={link.onClick}
               style={{ color: "#fff", textDecoration: "none", fontSize: 15, fontWeight: 500, opacity: 0.9, fontFamily: "'Poppins',sans-serif", transition: "color 0.2s" }}
               onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = Y; (e.currentTarget as HTMLElement).style.opacity = "1"; }}
               onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
            >{link.label}</a>
          ))}
        </motion.div>

        {/* Phone CTA */}
        <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          href="tel:03319992356"
          style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 600, color: "#fff", textDecoration: "none", border: `1.5px solid ${Y}`, borderRadius: 30, padding: "10px 22px", transition: "all 0.2s" }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = Y; (e.currentTarget as HTMLElement).style.color = "#1c1a24"; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
          className="vs-nav-cta"
        >☎ 0331 9992356</motion.a>

        {/* Hamburger */}
        <button onClick={() => setDrawerOpen(true)}
          style={{ display: "none", flexDirection: "column", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 4 }}
          className="vs-hamburger" aria-label="Open menu">
          <span style={{ display: "block", width: 22, height: 2, background: "#fff", borderRadius: 2 }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#fff", borderRadius: 2 }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#fff", borderRadius: 2 }} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 9000, background: "rgba(18,17,24,0.97)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
            <button onClick={() => setDrawerOpen(false)}
              style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", color: "#fff", fontSize: "1.8rem", cursor: "pointer" }}>✕</button>
            {[
              { label: "Our Story", href: "#about" },
              { label: "Menu",      href: "#", onClick: (e: React.MouseEvent) => { e.preventDefault(); setDrawerOpen(false); onMenuOpen(); } },
              { label: "Location",  href: "#contact" },
            ].map((link, i) => (
              <motion.a key={link.label} href={link.href} onClick={(e) => { link.onClick?.(e); setDrawerOpen(false); }}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                style={{ fontFamily: "'Playfair Display',serif", fontSize: "2rem", fontStyle: "italic", color: Y, textDecoration: "none" }}>
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .vs-nav {
          padding: 28px 60px 10px 68px;
        }
        @media (max-width: 768px) {
          .vs-nav-links, .vs-nav-cta { display: none !important; }
          .vs-hamburger { display: flex !important; }
          .vs-nav { padding: 20px 20px 10px 48px !important; }
        }
      `}</style>
    </>
  );
}
