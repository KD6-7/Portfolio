import { motion } from "framer-motion";
import { Mail, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { personal } from "../data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 100,
        paddingBottom: 60,
      }}
    >
      {/* Background orbs */}
      <div
        className="glow-orb"
        style={{
          width: 600,
          height: 600,
          background: "rgba(96,165,250,0.06)",
          top: "-10%",
          right: "-15%",
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: 400,
          height: 400,
          background: "rgba(167,139,250,0.05)",
          bottom: "10%",
          left: "-10%",
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
        {/* Status pill */}
        <motion.div {...fadeUp(0.1)} style={{ marginBottom: 28 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 14px",
              borderRadius: 99,
              background: "rgba(52,211,153,0.08)",
              border: "1px solid rgba(52,211,153,0.2)",
              fontSize: 13,
              color: "#6ee7b7",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#34d399",
                boxShadow: "0 0 8px #34d399",
                animation: "pulse 2s infinite",
              }}
            />
            Open to internships & entry-level roles
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontSize: "clamp(52px, 8vw, 96px)",
            fontWeight: 800,
            margin: 0,
            marginBottom: 16,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
          }}
        >
          Nihal N
        </motion.h1>

        {/* Titles row */}
        <motion.div
          {...fadeUp(0.3)}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px 0",
            marginBottom: 28,
          }}
        >
          {["AI/ML Student", "Full-Stack Developer", "Content Strategist"].map((t, i) => (
            <>
              <span
                key={t}
                style={{
                  fontSize: "clamp(16px, 2.4vw, 22px)",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 600,
                  color: i === 0 ? "#60a5fa" : i === 1 ? "#a78bfa" : "#34d399",
                }}
              >
                {t}
              </span>
              {i < 2 && (
                <span
                  style={{
                    color: "var(--text-dim)",
                    margin: "0 12px",
                    fontSize: 18,
                    fontWeight: 300,
                  }}
                >
                  /
                </span>
              )}
            </>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.4)}
          style={{
            fontSize: "clamp(17px, 2vw, 21px)",
            color: "var(--text-muted)",
            maxWidth: 560,
            margin: "0 0 40px",
            fontStyle: "italic",
            fontWeight: 300,
            lineHeight: 1.6,
          }}
        >
          I build intelligent systems — and write clearly about them.
        </motion.p>

        {/* Meta */}
        <motion.div
          {...fadeUp(0.45)}
          style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 44, color: "var(--text-muted)", fontSize: 14 }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MapPin size={14} style={{ color: "var(--blue)" }} />
            Bengaluru, India
          </span>
          <a
            href={`mailto:${personal.email}`}
            style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", textDecoration: "none" }}
          >
            <Mail size={14} style={{ color: "var(--blue)" }} />
            {personal.email}
          </a>
        </motion.div>

        {/* CTA row */}
        <motion.div {...fadeUp(0.55)} style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 52 }}>
          <a href="#projects" className="btn-primary">
            View Projects <ArrowRight size={15} />
          </a>
          <a href="#contact" className="btn-ghost">
            Get In Touch
          </a>
          <a href={personal.resumeTech} download className="btn-ghost">
            Tech Resume ↓
          </a>
          <a href={personal.resumeContent} download className="btn-ghost">
            Writing Resume ↓
          </a>
        </motion.div>

        {/* Dual track badges */}
        <motion.div
          {...fadeUp(0.65)}
          style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
        >
          <span className="chip chip-blue">💻 Software Development</span>
          <span className="chip chip-violet">✍️ Content & Technical Writing</span>
          <span className="chip chip-emerald">🤖 AI / ML Engineering</span>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
