import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink, GitFork, Link2 } from "lucide-react";
import { personal } from "../data/portfolio";

export default function Contact() {
  return (
    <footer id="contact" style={{ background: "var(--bg-2)", position: "relative", paddingTop: 80, paddingBottom: 48 }}>
      <div className="divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      {/* Glow */}
      <div
        className="glow-orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(96,165,250,0.04)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <p className="section-label" style={{ textAlign: "center" }}>Contact</p>
          <h2 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800, margin: "0 0 16px" }}>
            Let's build something — or{" "}
            <span className="grad-text">write about it.</span>
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 17, maxWidth: 480, margin: "0 auto 36px" }}>
            Open to software internships, AI/ML roles, content writing, and technical writing opportunities.
          </p>
          <a href={`mailto:${personal.email}`} className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>
            <Mail size={18} /> Say Hello
          </a>
        </motion.div>

        {/* Contact details + Resumes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 20,
            marginBottom: 60,
          }}
          className="contact-grid"
        >
          {[
            { icon: <Mail size={16} />, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
            { icon: <Phone size={16} />, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
            { icon: <MapPin size={16} />, label: "Location", value: personal.location, href: null },
          ].map((c) => (
            <div
              key={c.label}
              className="card"
              style={{ padding: "20px 20px", display: "flex", alignItems: "center", gap: 14 }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "rgba(96,165,250,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--blue)",
                  flexShrink: 0,
                }}
              >
                {c.icon}
              </div>
              <div>
                <div style={{ color: "var(--text-dim)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 2 }}>
                  {c.label}
                </div>
                {c.href ? (
                  <a href={c.href} style={{ color: "var(--text)", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
                    {c.value}
                  </a>
                ) : (
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{c.value}</span>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Resume download */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
            marginBottom: 60,
          }}
        >
          <a href={personal.resumeTech} download className="btn-ghost">
            ↓ Tech Resume (PDF)
          </a>
          <a href={personal.resumeContent} download className="btn-ghost">
            ↓ Writing Resume (PDF)
          </a>
        </motion.div>

        {/* Bottom bar */}
        <div className="divider" style={{ marginBottom: 28 }} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, letterSpacing: "-0.04em" }}>
            <span className="grad-text">N</span>
            <span>ihal N</span>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* TODO: Replace # with real GitHub URL */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
              aria-label="GitHub (TODO: update link)"
            >
              <GitFork size={18} />
            </a>
            {/* TODO: Replace # with real LinkedIn URL */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
              aria-label="LinkedIn (TODO: update link)"
            >
              <Link2 size={18} />
            </a>
            <a
              href={personal.blog}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 4, transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.target.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
            >
              Blog <ExternalLink size={12} />
            </a>
          </div>
          <span style={{ color: "var(--text-dim)", fontSize: 13 }}>
            © 2025 Nihal N
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
