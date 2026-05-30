import { motion } from "framer-motion";
import { recruiterFit, personal } from "../data/portfolio";

export default function RecruiterFit() {
  return (
    <section id="recruiter-fit" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48, textAlign: "center", maxWidth: 600, margin: "0 auto 48px" }}
        >
          <p className="section-label">Recruiter Fit</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Why hire someone who can{" "}
            <span className="grad-text">do both?</span>
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 16 }}>
            Two job tracks. One candidate. Scroll to see what I bring to each.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="rf-grid">
          {recruiterFit.map((fit, i) => (
            <motion.div
              key={fit.track}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="card"
              style={{
                padding: "32px 28px",
                background: i === 0
                  ? "linear-gradient(135deg, var(--bg-card), rgba(96,165,250,0.04))"
                  : "linear-gradient(135deg, var(--bg-card), rgba(167,139,250,0.04))",
              }}
            >
              <span className={`chip ${i === 0 ? "chip-blue" : "chip-violet"}`} style={{ marginBottom: 20, display: "inline-flex" }}>
                {i === 0 ? "💻" : "✍️"} {fit.track}
              </span>
              <ul style={{ margin: "0 0 24px", padding: 0, listStyle: "none" }}>
                {fit.points.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      marginBottom: 12,
                      color: "var(--text-muted)",
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: i === 0 ? "var(--blue)" : "var(--violet)", flexShrink: 0, marginTop: 2 }}>✓</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <p style={{ color: "var(--text-dim)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
                  Ideal roles
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {fit.roles.map((r) => (
                    <span
                      key={r}
                      className={`chip ${i === 0 ? "chip-blue" : "chip-violet"}`}
                      style={{ fontSize: 11 }}
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .rf-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
