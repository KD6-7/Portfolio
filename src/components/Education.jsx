import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Education</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Academic <span className="grad-text">foundation.</span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 680 }}>
          {education.map((e, i) => (
            <motion.div
              key={e.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card"
              style={{
                padding: e.highlight ? "28px 28px" : "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: e.highlight ? 48 : 38,
                  height: e.highlight ? 48 : 38,
                  borderRadius: 10,
                  background: e.highlight ? "rgba(96,165,250,0.12)" : "rgba(255,255,255,0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={e.highlight ? 22 : 18} style={{ color: e.highlight ? "var(--blue)" : "var(--text-muted)" }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ fontSize: e.highlight ? 17 : 15, fontWeight: 700, margin: 0, marginBottom: 3 }}>
                      {e.institution}
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: 14, margin: 0 }}>{e.degree}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 4 }}>{e.duration}</div>
                    <span
                      className={e.highlight ? "chip chip-blue" : "chip chip-emerald"}
                      style={{ fontSize: 12 }}
                    >
                      {e.grade}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
