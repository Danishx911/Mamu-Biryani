"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import { StarAnise, CardamomPod, BayLeaf, CinnamonStick, Peppercorns } from "./SpiceSVGs";

const Y = "#f6a51a";

function FloatingSpice({ children, style, animClass }: { children: React.ReactNode; style: React.CSSProperties; animClass: string }) {
  return (
    <div className={`absolute pointer-events-none z-10 opacity-0 ${animClass} hidden md:block`} style={style}>
      {children}
    </div>
  );
}

export default function Hero({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header style={{ position: "relative", background: "#121118", overflow: "hidden", fontFamily: "'Poppins',sans-serif" }}>

      {/* Left yellow stripe */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 34, zIndex: 10,
        background: `repeating-linear-gradient(180deg, ${Y} 0 40px, #2a2733 40px 42px)`,
      }} />

      <Navbar onMenuOpen={onMenuOpen} />

      {/* Hero grid */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "center", padding: "100px 60px 80px 68px", position: "relative", zIndex: 10, minHeight: "100vh" }}>

        {/* LEFT text */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            style={{ fontSize: "clamp(2rem,4.5vw,52px)", fontWeight: 800, lineHeight: 1.08, color: "#fff", letterSpacing: -1, margin: 0 }}
          >
            Grab Big Deals<br />
            on <span style={{ color: Y }}>Mamu Biryani!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
            style={{ marginTop: 22, color: "#a9a7b3", fontSize: 16, maxWidth: 430, lineHeight: 1.6 }}
          >
            Get your amazing Karachi-style Biryani from us today — slow-cooked over generations, served fresh every night in Township, Lahore.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}
            onClick={onMenuOpen}
            style={{
              display: "inline-block", marginTop: 34, background: Y, color: "#1c1a24",
              fontWeight: 700, fontSize: 16, padding: "16px 40px", borderRadius: 30,
              border: "none", cursor: "pointer",
              boxShadow: "0 10px 25px -8px rgba(246,165,26,0.6)",
              transition: "transform 0.2s, box-shadow 0.2s", fontFamily: "'Poppins',sans-serif",
            }}
            whileHover={{ y: -2 }}
          >
            View Full Menu →
          </motion.button>
        </div>

        {/* RIGHT image */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 460 }}>

            {/* Spinning dots */}
            <motion.span
              animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{ position: "absolute", width: 16, height: 16, background: Y, borderRadius: 4, bottom: "6%", left: "-2%", transformOrigin: "center" }}
            />
            <motion.span
              animate={{ rotate: -360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{ position: "absolute", width: 16, height: 16, background: Y, borderRadius: 4, top: "36%", right: "-4%", transformOrigin: "center" }}
            />

            {/* Floating spice SVGs */}
            <FloatingSpice style={{ top: "5%", left: "-8%", width: 60, filter: "blur(1px)" }} animClass="animate-spice-1"><StarAnise /></FloatingSpice>
            <FloatingSpice style={{ bottom: "20%", left: "-6%", width: 36, filter: "blur(1.5px)" }} animClass="animate-spice-2"><CardamomPod /></FloatingSpice>
            <FloatingSpice style={{ bottom: "10%", right: "-5%", width: 50, filter: "blur(1px)" }} animClass="animate-spice-3"><BayLeaf /></FloatingSpice>
            <FloatingSpice style={{ top: "10%", right: "-4%", width: 18, height: 70, filter: "blur(1.5px)" }} animClass="animate-spice-4"><CinnamonStick /></FloatingSpice>
            <FloatingSpice style={{ top: "40%", right: "-8%", width: 45, filter: "blur(2px)" }} animClass="animate-spice-1"><Peppercorns /></FloatingSpice>

            {/* Biryani image */}
            <motion.div
              animate={{ y: [0, -10, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src="/images/biryani.png" alt="Mamu Biryani" width={460} height={460} priority
                style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", objectPosition: "center", borderRadius: "50%", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.7))", display: "block", background: "#1c1a24" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 980px) {
          section { grid-template-columns: 1fr !important; padding: 120px 24px 60px 54px !important; }
        }
        @media (max-width: 640px) {
          section { padding-left: 50px !important; padding-right: 20px !important; }
        }
      `}</style>
    </header>
  );
}
