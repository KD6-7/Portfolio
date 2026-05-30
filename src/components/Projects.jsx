import { motion } from "framer-motion";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { projects } from "../data/portfolio";

const colorMap = {
  blue: { chip: "chip-blue", accent: "var(--blue)", glow: "rgba(96,165,250,0.08)" },
  violet: { chip: "chip-violet", accent: "var(--violet)", glow: "rgba(167,139,250,0.08)" },
  emerald: { chip: "chip-emerald", accent: "var(--emerald)", glow: "rgba(52,211,153,0.08)" },
  amber: { chip: "chip-amber", accent: "var(--amber)", glow: "rgba(251,191,36,0.08)" },
};

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Projects</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Things I've <span className="grad-text">actually built.</span>
          </h2>
        </motion.div>

        {/* Featured project */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="card"
            style={{
              padding: "36px 36px",
              marginBottom: 24,
              background: `linear-gradient(135deg, var(--bg-card) 60%, ${colorMap[featured.color].glow})`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Corner accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 4,
                height: "100%",
                background: `linear-gradient(to bottom, ${colorMap[featured.color].accent}, transparent)`,
                borderRadius: "16px 0 0 16px",
              }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span className="chip chip-amber" style={{ fontSize: 11 }}>
                    <Star size={10} style={{ marginRight: 4 }} />
                    Featured Project
                  </span>
                  <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{featured.type}</span>
                </div>
                <h3 style={{ fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 700, margin: 0, marginBottom: 4 }}>
                  {featured.name}
                </h3>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {/* TODO: Replace href with real repo / demo links */}
                <a
                  href={featured.repo || "#"}
                  className="btn-ghost"
                  style={{ padding: "7px 14px", fontSize: 13, opacity: featured.repo ? 1 : 0.4, pointerEvents: featured.repo ? "auto" : "none" }}
                  title={featured.repo ? "GitHub Repo" : "TODO: Add repo link"}
                >
                  <GitFork size={14} /> Repo
                </a>
                <a
                  href={featured.demo || "#"}
                  className="btn-primary"
                  style={{ padding: "7px 14px", fontSize: 13, opacity: featured.demo ? 1 : 0.4, pointerEvents: featured.demo ? "auto" : "none" }}
                  title={featured.demo ? "Live Demo" : "TODO: Add demo link"}
                >
                  <ExternalLink size={14} /> Demo
                </a>
              </div>
            </div>

            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 20, maxWidth: 700, fontSize: 15 }}>
              {featured.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {featured.stack.map((s) => (
                <span key={s} className={`chip ${colorMap[featured.color].chip}`}>{s}</span>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
              {featured.highlights.map((h) => (
                <div
                  key={h}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    padding: "12px 14px",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                  }}
                >
                  <span style={{ color: colorMap[featured.color].accent, fontSize: 16, lineHeight: 1 }}>→</span>
                  <span style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.5 }}>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Other projects grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
          {rest.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card"
              style={{
                padding: "26px 24px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, ${colorMap[p.color].accent}, transparent)`,
                  borderRadius: "16px 16px 0 0",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{p.type}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  {p.repo && (
                    <a href={p.repo} style={{ color: "var(--text-muted)" }} aria-label="GitHub">
                      <GitFork size={15} />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} style={{ color: "var(--text-muted)" }} aria-label="Demo">
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{p.name}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                {p.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.stack.map((s) => (
                  <span key={s} className={`chip ${colorMap[p.color].chip}`} style={{ fontSize: 11 }}>
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
