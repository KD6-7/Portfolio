import { engineerManifest, writerManifest } from "../data/portfolio";

// pad keys so the "=" column lines up like a config file
const keyWidth = Math.max(...engineerManifest.map(([k]) => k.length));

export default function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> skills
          </span>
          <span className="m-note">both columns are true</span>
        </div>
        <div>
          <h2>
            Two manifests, <em>one person</em>
          </h2>
          <div className="manifests">
            <div className="manifest">
              <h3>
                the engineer <span className="amp">&amp;</span>
              </h3>
              <pre className="man-code">
                {engineerManifest.map(([key, value]) => (
                  <span key={key}>
                    <span className="k">{key.padEnd(keyWidth)}</span> <span className="eq">=</span>{" "}
                    {value}
                    {"\n"}
                  </span>
                ))}
              </pre>
            </div>
            <div className="manifest">
              <h3>
                <span className="amp">&amp;</span> the writer
              </h3>
              <p className="man-prose">
                {writerManifest.map((skill, i) => (
                  <span key={skill}>
                    {skill}
                    <span className="sep">{i < writerManifest.length - 1 ? " , " : " ."}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
