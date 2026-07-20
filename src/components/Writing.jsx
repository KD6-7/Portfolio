import { personal, roles } from "../data/portfolio";

export default function Writing() {
  return (
    <section className="sec" id="written">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> written
          </span>
        </div>
        <div>
          <h2>
            Words, <em>published</em>
          </h2>

          {roles.map((r) => (
            <article className="role" key={r.role}>
              <div className="entry-head">
                <h3>
                  {r.role}
                  {r.fnref && (
                    <a className="fnref" href="#footnotes" aria-label="see footnotes">
                      {r.fnref}
                    </a>
                  )}
                </h3>
                <span className="entry-type">{r.org}</span>
              </div>
              <ul>
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}

          <div className="blog-card">
            <p>Off the clock I write about cinema — long-form, opinionated, unhurried.</p>
            <a className="textlink" href={personal.blog} target="_blank" rel="noreferrer">
              justanothercinephile05 — the blog ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
