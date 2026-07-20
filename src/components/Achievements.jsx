import { footnotes } from "../data/portfolio";

export default function Achievements() {
  return (
    <section className="sec" id="footnotes">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> footnotes
          </span>
          <span className="m-note">the parts a résumé skips</span>
        </div>
        <div>
          <h2>
            Notes &amp; <em>citations</em>
          </h2>
          <ul className="footnotes">
            {footnotes.map((f) => (
              <li key={f.mark}>
                <span className="mark">{f.mark}</span>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
