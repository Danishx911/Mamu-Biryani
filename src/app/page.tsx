"use client";

import { useState } from "react";
import Hero from "@/components/hero/Hero";
import MenuOverlay from "@/components/MenuOverlay";

const Y = "#f6a51a";
const DARK = "#121118";
const DARK2 = "#17151f";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ── HERO ── */}
      <Hero onMenuOpen={() => setMenuOpen(true)} />

      {/* ── INFO STRIP ── */}
      {/* ── INFO STRIP ── */}
      <div style={{
        background: "#130c07",
        borderTop: `8px solid transparent`,
        borderImage: `repeating-linear-gradient(90deg, ${Y} 0 40px, #2a2733 40px 42px) 1`,
      }}>
        <div className="info-strip-container" style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
          {[
            { icon: "🕐", label: "HOURS",        value: "Open Daily · 12 PM – 2 AM" },
            { icon: "📍", label: "LOCATION",     value: "Sector B-1, Block 6 · Township" },
            { icon: "📞", label: "RESERVATIONS", value: "0331 9992356" },
          ].map((item, i) => (
            <div key={item.label} className="info-item" style={{
              flex: "1 1 220px", padding: "28px 32px",
              display: "flex", alignItems: "center", gap: 14,
            }}>
              <span style={{ fontSize: "1.2rem", color: Y }}>{item.icon}</span>
              <div>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 9, letterSpacing: "0.25em", textTransform: "uppercase", color: Y, marginBottom: 4 }}>{item.label}</p>
                <p style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, color: "#f5f0e8", fontSize: 15 }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background: DARK2, padding: "80px 0" }}>
        <div className="about-container" style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 60, alignItems: "center" }}>
          <div style={{ flex: "1 1 340px" }}>
            <img src="/images/biryani.png" alt="Our Story" style={{ width: "100%", borderRadius: 12, objectFit: "cover", maxHeight: 380 }} />
          </div>
          <div style={{ flex: "1 1 340px" }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: Y, marginBottom: 12 }}>Our Story</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.2 }}>A Legacy Born in Karachi</h2>
            <div style={{ width: 48, height: 3, background: Y, marginBottom: 24, borderRadius: 2 }} />
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#a9a7b3", lineHeight: 1.85, marginBottom: 16 }}>
              What started as a family secret in the streets of Karachi has travelled to the heart of Lahore. Mamu Biryani is more than a meal — it is a ritual passed down through generations.
            </p>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#a9a7b3", lineHeight: 1.85 }}>
              Every grain of basmati, every hand-ground spice, every dum-sealed pot tells the same story: a commitment to authentic flavour that no shortcut can replicate.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES US SPECIAL ── */}
      <section style={{ background: DARK, padding: "80px 0" }}>
        <div className="special-container" style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: Y, marginBottom: 12 }}>Why Mamu Biryani</p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#fff", marginBottom: 8 }}>What Makes Us Special</h2>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 48 }}>
            <div style={{ width: 40, height: 1, background: Y, opacity: 0.6 }} />
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: Y }} />
            <div style={{ width: 40, height: 1, background: Y, opacity: 0.6 }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 30, justifyContent: "center" }}>
            {[
              { img: "/images/spices.png",       title: "Authentic Spices",   desc: "Hand-ground masalas prepared fresh daily from a recipe passed down through generations." },
              { img: "/images/basmati.png",       title: "Premium Basmati",   desc: "Aged long-grain basmati rice for that perfect fluffy, aromatic texture every time." },
              { img: "/images/quick-service.png", title: "Quick Service",     desc: "Prompt, attentive service that gets your meal to the table fresh and fast, every time." },
            ].map(item => (
              <div key={item.title} style={{ flex: "1 1 260px", maxWidth: 300, padding: "32px 24px", background: DARK2, borderRadius: 12, textAlign: "center" }}>
                <div style={{ width: 187, height: 187, borderRadius: "50%", overflow: "hidden", margin: "0 auto 20px", border: "1px solid rgba(246,165,26,0.2)" }}>
                  <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", fontWeight: 700, color: "#fff", marginBottom: 10 }}>{item.title}</h4>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "#a9a7b3", lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: DARK2, padding: "60px 0" }}>
        <div className="stats-container" style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "center", textAlign: "center" }}>
          {[
            { value: "3,864+", label: "Happy Customers" },
            { value: "12+",    label: "Premium Dishes"  },
            { value: "25+",    label: "Years Experience" },
            { value: "1",      label: "Signature Recipe" },
          ].map(s => (
            <div key={s.label} style={{ flex: "1 1 160px" }}>
              <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "2.6rem", fontWeight: 700, color: Y, marginBottom: 6 }}>{s.value}</p>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9a7b3" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section style={{ background: DARK, padding: "80px 40px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontFamily: "Georgia,serif", fontSize: "5rem", lineHeight: 0.6, color: Y, marginBottom: 24 }}>"</div>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.1rem,2.5vw,1.5rem)", fontStyle: "italic", color: "#fff", lineHeight: 1.7, marginBottom: 28 }}>
            Best biryani in Lahore, hands down. The aroma alone takes you straight to Karachi. We come here every week!
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <div style={{ width: 40, height: 1, background: Y }} />
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: Y }}>Happy Customer · Township Lahore</p>
            <div style={{ width: 40, height: 1, background: Y }} />
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: DARK, padding: "80px 0" }}>
        <div className="contact-container" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: Y, marginBottom: 12 }}>Find Us</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#fff" }}>Visit Our Restaurant</h2>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 16 }}>
              <div style={{ width: 40, height: 1, background: Y, opacity: 0.6 }} />
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: Y }} />
              <div style={{ width: 40, height: 1, background: Y, opacity: 0.6 }} />
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", overflow: "hidden", borderRadius: 12, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div className="contact-info-panel" style={{ flex: "0 0 380px", background: DARK2, padding: "48px 40px", display: "flex", flexDirection: "column", gap: 28 }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.6rem", fontWeight: 700, color: "#fff", margin: 0 }}>Come Taste the Legend</h3>
              {[
                { icon: "📍", label: "Address",  value: "F846+C5R, Sector B-1 Block 6\nSector B 1 Township, Lahore" },
                { icon: "☎",  label: "Phone",    value: "0331 9992356" },
                { icon: "⏰", label: "Hours",    value: "Open Daily: 12:00 PM – 2:00 AM" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span style={{ fontSize: "1.1rem", color: Y, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: Y, opacity: 0.7, marginBottom: 4 }}>{item.label}</p>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 1.6, whiteSpace: "pre-line" }}>{item.value}</p>
                  </div>
                </div>
              ))}
              <a href="https://web.facebook.com/p/Mamu-Biryani-61567161694139/" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", fontFamily: "'Poppins',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: Y, border: `1.5px solid ${Y}`, borderRadius: 30, padding: "10px 24px", textDecoration: "none", width: "fit-content", transition: "all 0.2s" }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = Y; (e.currentTarget as HTMLElement).style.color = "#1c1a24"; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = Y; }}
              >Facebook</a>
            </div>
            <div className="contact-map-container" style={{ flex: 1, minHeight: 380 }}>
              <iframe
                src="https://www.google.com/maps?q=31.456264,74.310419&z=17&output=embed"
                style={{ width: "100%", height: "100%", border: 0, minHeight: 380, filter: "grayscale(1)" }}
                loading="lazy" title="Mamu Biryani Location" allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer-container" style={{ background: "#0d0b09", fontFamily: "'Poppins',sans-serif", color: "#a9a7b3" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, paddingBottom: 40, borderBottom: "1px solid rgba(246,165,26,0.12)" }}>
            <div style={{ flex: "1 1 240px" }}>
              <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.4rem", fontWeight: 700, color: "#fff", marginBottom: 4 }}>Mamu Biryani</p>
              <p style={{ fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: Y, marginBottom: 14 }}>Township · Lahore</p>
              <p style={{ fontSize: 13, lineHeight: 1.7 }}>Bringing the legendary taste of Karachi's finest biryani to the heart of Lahore.</p>
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <p style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: Y, fontWeight: 700, marginBottom: 16 }}>Quick Links</p>
              {[{ l: "Our Story", h: "#about" }, { l: "Menu", h: "#" }, { l: "Location & Hours", h: "#contact" }, { l: "Call Us", h: "tel:03319992356" }].map(({ l, h }) => (
                <a key={l} href={h} onClick={l === "Menu" ? (e) => { e.preventDefault(); setMenuOpen(true); } : undefined}
                  style={{ display: "block", fontSize: 13, color: "#a9a7b3", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                  onMouseOver={e => (e.currentTarget as HTMLElement).style.color = "#ffcf6b"}
                  onMouseOut={e => (e.currentTarget as HTMLElement).style.color = "#a9a7b3"}
                >{l}</a>
              ))}
            </div>
            <div style={{ flex: "1 1 200px" }}>
              <p style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: Y, fontWeight: 700, marginBottom: 16 }}>Get In Touch</p>
              <p style={{ fontSize: 13, marginBottom: 8 }}>📍 Sector B-1 Block 6, Township Lahore</p>
              <p style={{ fontSize: 13, marginBottom: 8 }}>☎ 0331 9992356</p>
              <p style={{ fontSize: 13 }}>⏰ 12:00 PM – 2:00 AM Daily</p>
            </div>
          </div>
          <div style={{ paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
            <p style={{ fontSize: 12 }}>© {new Date().getFullYear()} Mamu Biryani Township. All Rights Reserved.</p>
            <p style={{ fontSize: 11, color: "rgba(246,165,26,0.3)", letterSpacing: "0.18em", textTransform: "uppercase" }}>Need a website? Contact Danish · 0370 7456714</p>
          </div>
        </div>
      </footer>

      {/* ── WHATSAPP FLOATING BUTTON ── */}
      <a href="https://wa.me/923319992356?text=Hello!%20I'd%20like%20to%20know%20more%20about%20Mamu%20Biryani."
        target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        style={{ position: "fixed", bottom: 25, right: 20, width: 58, height: 58, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,0,0,0.25)", zIndex: 99999, textDecoration: "none" }}>
        <svg viewBox="0 0 32 32" fill="white" width={32} height={32}>
          <path d="M16.004 0C7.165 0 0 7.163 0 16c0 2.82.74 5.566 2.146 7.97L.06 31.97a.667.667 0 0 0 .82.82l8.073-2.087A15.93 15.93 0 0 0 16.004 32C24.84 32 32 24.837 32 16S24.84 0 16.004 0Zm0 29.227a13.16 13.16 0 0 1-6.71-1.84l-.48-.286-4.79 1.238 1.27-4.66-.31-.48A13.18 13.18 0 0 1 2.773 16c0-7.305 5.94-13.227 13.23-13.227 7.292 0 13.224 5.922 13.224 13.227 0 7.305-5.932 13.227-13.224 13.227Zm7.27-9.91c-.397-.198-2.345-1.157-2.708-1.29-.364-.133-.63-.198-.895.198-.265.397-1.027 1.29-1.26 1.555-.232.265-.464.298-.86.1-2.32-1.16-3.838-2.066-5.363-4.683-.405-.7.405-.65 1.158-2.163.13-.265.066-.497-.066-.695-.133-.198-.895-2.165-1.225-2.965-.323-.78-.652-.674-.895-.687-.232-.012-.497-.012-.762-.012-.265 0-.696.1-1.06.497-.364.397-1.39 1.36-1.39 3.32 0 1.96 1.426 3.85 1.624 4.115.198.265 2.73 4.166 6.622 5.68 3.892 1.515 3.892 1.01 4.59.946.696-.066 2.345-.96 2.673-1.886.33-.927.33-1.72.232-1.886-.1-.166-.364-.265-.762-.464Z" />
        </svg>
      </a>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${DARK}; overflow-x: hidden; }

        .info-strip-container {
          padding-left: 34px;
        }
        .info-item {
          border-right: 1px solid rgba(201,169,110,0.12);
        }
        .about-container, .special-container, .stats-container, .contact-container {
          padding: 0 48px;
        }
        .footer-container {
          padding: 56px 48px;
        }

        @media (max-width: 768px) {
          .info-strip-container {
            padding-left: 44px !important;
            padding-right: 16px !important;
          }
          .info-item {
            border-right: none !important;
            border-bottom: 1px solid rgba(201,169,110,0.12) !important;
            padding: 20px 16px !important;
            flex: 1 1 100% !important;
          }
          .info-item:last-child {
            border-bottom: none !important;
          }
          .about-container, .special-container, .stats-container, .contact-container {
            padding: 0 20px !important;
          }
          .footer-container {
            padding: 40px 20px !important;
          }
        }

        @media (max-width: 480px) {
          .contact-info-panel {
            flex: 1 1 100% !important;
            padding: 32px 20px !important;
          }
          .contact-map-container {
            min-height: 280px !important;
            flex: 1 1 100% !important;
          }
          .contact-map-container iframe {
            min-height: 280px !important;
          }
        }
      `}</style>
    </>
  );
}
