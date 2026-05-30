import { motion } from "framer-motion";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Experience</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Where I've <span className="grad-text">contributed.</span>
          </h2>
        </motion.div>

        <div style={{ maxWidth: 720 }}>
          {experience.map((e, i) => (
            <motion.div
              key={e.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              style={{
                display: "flex",
                gap: 24,
                marginBottom: i < experience.length - 1 ? 40 : 0,
              }}
            >
              {/* Timeline */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div className="tl-dot" />
                {i < experience.length - 1 && (
                  <div
                    style={{
                      flex: 1,
                      width: 1,
                      background: "linear-gradient(to bottom, rgba(96,165,250,0.4), transparent)",
                      marginTop: 8,
                    }}
                  />
                )}
              </div>

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{e.role}</h3>
                  <span
                    style={{
                      fontSize: 12,
                      padding: "3px 10px",
                      borderRadius: 99,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {e.duration}
                  </span>
                </div>
                {e.orgUrl ? (
                  <a
                    href={e.orgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--blue)",
                      fontSize: 14,
                      textDecoration: "none",
                      display: "inline-block",
                      marginBottom: 14,
                    }}
                  >
                    {e.org} ↗
                  </a>
                ) : (
                  <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 14 }}>{e.org}</p>
                )}
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {e.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        marginBottom: 8,
                        color: "var(--text-muted)",
                        fontSize: 14,
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ color: "var(--blue)", marginTop: 2, flexShrink: 0 }}>–</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
