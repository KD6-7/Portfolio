import { personal } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero page" id="top">
      <div className="hero-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">¶</span> draft 07 — jul 2026
          </span>
          <span className="m-note">final, this time. —n</span>
        </div>
        <div>
          <h1>Nihal N</h1>
          <p className="titles">
            ai/ml student <span className="dot">·</span> full-stack developer{" "}
            <span className="dot">·</span> <span className="strike">stand-up comedian</span>{" "}
            <span className="correction">content strategist</span>
          </p>
          <p className="draftline">
            I build intelligent systems — and write
            <span className="ins">
              <span className="ins-caret">‸</span>
              <span className="ins-word">clearly</span>
            </span>{" "}
            about them.
          </p>
          <p className="hero-meta">
            <span className="status">open to internships &amp; entry-level roles</span> —{" "}
            {personal.location}
          </p>
          <div className="cta-row">
            <a className="btn" href="#built">view projects ↓</a>
            <a className="textlink" href={personal.resumeTech} download>tech résumé (pdf)</a>
            <a className="textlink" href={personal.resumeContent} download>writing résumé (pdf)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
