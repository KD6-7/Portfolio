import { motion } from "framer-motion";
import { techSkills, writingSkills } from "../data/portfolio";

const categories = [...new Set(techSkills.map((s) => s.category))];

const catColor = {
  Language: "chip-blue",
  Frontend: "chip-violet",
  Backend: "chip-emerald",
  "AI/ML": "chip-amber",
  Database: "chip-blue",
  Tools: "chip-violet",
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 56 }}
        >
          <p className="section-label">Dual Identity</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, maxWidth: 600 }}>
            Two skill tracks.{" "}
            <span className="grad-text">One person.</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="skills-grid">
          {/* Technical skills */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="card"
            style={{ padding: "32px 28px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <span style={{ fontSize: 22 }}>💻</span>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Technical Skills</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 13, margin: 0 }}>Software · AI/ML · Full-Stack</p>
              </div>
            </div>

            {categories.map((cat) => (
              <div key={cat} style={{ marginBottom: 18 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                    marginBottom: 8,
                  }}
                >
                  {cat}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {techSkills
                    .filter((s) => s.category === cat)
                    .map((s) => (
                      <span key={s.label} className={`chip ${catColor[cat] || "chip-blue"}`}>
                        {s.label}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Writing skills */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="card"
            style={{ padding: "32px 28px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <span style={{ fontSize: 22 }}>✍️</span>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Writing & Communication</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 13, margin: 0 }}>Content · Strategy · Storytelling</p>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {writingSkills.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  viewport={{ once: true }}
                  className="chip chip-violet"
                  style={{ fontSize: 13, padding: "5px 12px" }}
                >
                  {s}
                </motion.span>
              ))}
            </div>

            <div
              style={{
                marginTop: 28,
                padding: "16px 18px",
                borderRadius: 10,
                background: "rgba(167,139,250,0.06)",
                border: "1px solid rgba(167,139,250,0.15)",
              }}
            >
              <p style={{ margin: 0, fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>
                <span style={{ color: "var(--violet)", fontWeight: 600 }}>Unique edge:</span>{" "}
                Technical background makes me a stronger communicator — I understand what I'm writing about at a systems level.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
