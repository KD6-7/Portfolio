import { tracks } from "../data/portfolio";

export default function RecruiterFit() {
  return (
    <section className="sec" id="hiring">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> hiring
          </span>
        </div>
        <div>
          <h2>
            Two résumés, <em>on purpose</em>
          </h2>
          <p className="hire-intro">
            Pick the column that matches your opening — or take both. The overlap is the point.
          </p>
          <div className="tracks">
            {tracks.map((t) => (
              <div className="track" key={t.title}>
                <h3>{t.title}</h3>
                <span className="m-label">{t.label}</span>
                <ul>
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="roles">
                  {t.roles.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
                <a className="textlink" href={t.resume} download>
                  {t.resumeLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
