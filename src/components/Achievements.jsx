import { motion } from "framer-motion";
import { achievements, positions } from "../data/portfolio";

const colorMap = {
  blue: "chip-blue",
  violet: "chip-violet",
  emerald: "chip-emerald",
  amber: "chip-amber",
};

const accentMap = {
  blue: "var(--blue)",
  violet: "var(--violet)",
  emerald: "var(--emerald)",
  amber: "var(--amber)",
};

export default function Achievements() {
  return (
    <section id="achievements" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }} className="ach-grid">
          {/* Achievements */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              style={{ marginBottom: 36 }}
            >
              <p className="section-label">Achievements</p>
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 34px)", fontWeight: 700 }}>
                Highlights that <span className="grad-text">stand out.</span>
              </h2>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {achievements.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card"
                  style={{ padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: `rgba(0,0,0,0.3)`,
                      border: `1px solid ${accentMap[a.color]}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {a.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 5px" }}>{a.title}</h4>
                    <p style={{ color: "var(--text-muted)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>{a.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Positions */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              style={{ marginBottom: 36 }}
            >
              <p className="section-label">Positions of Responsibility</p>
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 34px)", fontWeight: 700 }}>
                Campus <span className="grad-text-2">leadership.</span>
              </h2>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {positions.map((p, i) => (
                <motion.div
                  key={p.role}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card"
                  style={{ padding: "22px 22px" }}
                >
                  <h4 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>{p.role}</h4>
                  <p style={{ color: "var(--blue)", fontSize: 13, margin: "0 0 8px" }}>{p.org}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .ach-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
