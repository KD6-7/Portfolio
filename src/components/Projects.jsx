import { featuredProject, projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="sec" id="built">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> built
          </span>
          <span className="m-note">show, don’t tell</span>
        </div>
        <div>
          <h2>
            Systems, <em>shipped</em>
          </h2>

          <article className="screen">
            <div className="screen-bar">
              <span>{featuredProject.path}</span>
              <span className="tag">featured</span>
            </div>
            <div className="screen-body">
              <h3>{featuredProject.name}</h3>
              <p className="desc">{featuredProject.description}</p>
              <ul>
                {featuredProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="stackline">
                <b>stack</b> {featuredProject.stack}
              </p>
            </div>
          </article>
          <p className="screen-note">
            Built with <span className="red">zero paid APIs and zero mock data</span> — every
            number on the dashboard is real.
          </p>

          {projects.map((p) => (
            <article className="entry" key={p.name}>
              <div className="entry-head">
                <h3>
                  {p.name}
                  {p.fnref && (
                    <a className="fnref" href="#footnotes" aria-label="see footnotes">
                      {p.fnref}
                    </a>
                  )}
                </h3>
                <span className="entry-type">{p.type}</span>
              </div>
              <p>{p.description}</p>
              <p className="stackline">
                <b>stack</b> {p.stack}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
