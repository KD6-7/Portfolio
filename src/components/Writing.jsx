import { motion } from "framer-motion";
import { ExternalLink, PenLine } from "lucide-react";
import { personal } from "../data/portfolio";

const writingSamples = [
  {
    type: "Blog",
    title: "Long-Form Film & Culture Writing",
    desc: "Original essays and reviews on cinema, culture, and ideas — written for a general audience with a clear editorial voice.",
    url: personal.blog,
    tag: "Personal Blog",
  },
  {
    type: "Event Copy",
    title: "College Event Communications",
    desc: "Promotional content, social media copy, and web editorial produced for RNSIT MUNSoc and Luminus events — contributing to strong attendance and engagement.",
    url: null,
    tag: "RNSIT MUNSoc & Luminus",
  },
  {
    type: "Stand-Up Comedy",
    title: "Anecdotal & Observational Writing",
    desc: "Performance writing rooted in observation and narrative structure — a form that sharpens precision, clarity, and audience awareness.",
    url: null,
    tag: "Live Performance",
  },
];

export default function Writing() {
  return (
    <section id="writing" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Writing & Content Portfolio</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Words that <span className="grad-text-2">do work.</span>
          </h2>
          <p style={{ color: "var(--text-muted)", maxWidth: 540, marginTop: 12, fontSize: 16 }}>
            Writing is not a side skill — it's a parallel practice. Here's where the voice lives.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginBottom: 36 }}>
          {writingSamples.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card"
              style={{ padding: "26px 24px" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <span className="chip chip-violet" style={{ fontSize: 11 }}>{s.type}</span>
                {s.url && (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.target.style.color = "var(--violet)")}
                    onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
                    aria-label="Open link"
                  >
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, lineHeight: 1.4 }}>{s.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 14 }}>{s.desc}</p>
              <span style={{ color: "var(--text-dim)", fontSize: 12 }}>{s.tag}</span>
            </motion.div>
          ))}
        </div>

        {/* Blog CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            padding: "28px 32px",
            borderRadius: 16,
            background: "linear-gradient(135deg, rgba(167,139,250,0.08), rgba(52,211,153,0.06))",
            border: "1px solid rgba(167,139,250,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "rgba(167,139,250,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PenLine size={20} style={{ color: "var(--violet)" }} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>justanothercinephile05.blogspot.com</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Personal blog — film, culture, and long-form writing</div>
            </div>
          </div>
          <a
            href={personal.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ whiteSpace: "nowrap" }}
          >
            Read Blog <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
