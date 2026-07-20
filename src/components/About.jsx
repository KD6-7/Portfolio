export default function About() {
  return (
    <section className="sec" id="about">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> about
          </span>
          <span className="m-note">who is this?</span>
        </div>
        <div className="prose">
          <p>
            Third-year B.E. student in AI &amp; Machine Learning at RNS Institute of Technology,
            Bengaluru. I work <span className="hl">the seam between software and language</span>:
            building full-stack systems — FastAPI backends, React frontends, Postgres, LLM
            pipelines — while editing club blogs, writing long-form film essays, and leading a
            team of junior writers.
          </p>
          <p>
            Most people pick one track. <span className="hl">I never saw the point.</span> The
            engineering makes the writing precise; the writing makes the engineering explainable.
          </p>
        </div>
      </div>
    </section>
  );
}
