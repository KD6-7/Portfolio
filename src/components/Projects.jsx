import { Fragment } from "react";
import { featuredProjects, projects } from "../data/portfolio";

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

          {featuredProjects.map((f) => (
            <Fragment key={f.name}>
              <article className="screen">
                <div className="screen-bar">
                  <span>{f.path}</span>
                  <span className="tag">{f.tag}</span>
                </div>
                <div className="screen-body">
                  <h3>{f.name}</h3>
                  <p className="desc">{f.description}</p>
                  <ul>
                    {f.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="stackline">
                    <b>stack</b> {f.stack}
                  </p>
                  {f.repo && (
                    <a className="screen-link" href={f.repo} target="_blank" rel="noreferrer">
                      {f.repoLabel}
                    </a>
                  )}
                </div>
              </article>
              {f.note && (
                <p className="screen-note">
                  {f.note.before}
                  <span className="red">{f.note.accent}</span>
                  {f.note.after}
                </p>
              )}
            </Fragment>
          ))}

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
