import { motion } from "framer-motion";
import { personal } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <p className="section-label">About</p>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 42px)", fontWeight: 700, marginBottom: 20 }}>
              A rare combo — I can{" "}
              <span className="grad-text">build it</span> and{" "}
              <span className="grad-text-2">explain it.</span>
            </h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 20, fontSize: 16 }}>
              {personal.bio}
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: 16 }}>
              Outside of code and writing, I perform anecdotal and observational stand-up comedy — which, as it turns out, is great training for structuring arguments, reading an audience, and communicating without filler.
            </p>
          </motion.div>

          {/* Right: stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
          >
            {[
              { value: "8.04", label: "CGPA", sub: "B.E. AI & ML, VTU", color: "var(--blue)" },
              { value: "4", label: "Projects Built", sub: "Real systems, real data", color: "var(--violet)" },
              { value: "2+", label: "Years Writing", sub: "Blogs, clubs, content", color: "var(--emerald)" },
              { value: "3", label: "Awards", sub: "Writing & AI competitions", color: "var(--amber)" },
            ].map((s) => (
              <div
                key={s.label}
                className="card"
                style={{ padding: "24px 20px" }}
              >
                <div
                  style={{
                    fontSize: 36,
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 800,
                    color: s.color,
                    lineHeight: 1,
                    marginBottom: 6,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{s.label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{s.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
