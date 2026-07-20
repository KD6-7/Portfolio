import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="sec" id="education">
      <div className="page sec-grid">
        <div className="marginalia">
          <span className="m-label">
            <span className="pilcrow">§</span> education
          </span>
        </div>
        <div>
          <h2>
            The <em>transcript</em>
          </h2>
          <div className="transcript-wrap">
            <table className="transcript">
              <thead>
                <tr>
                  <th>institution</th>
                  <th>credential</th>
                  <th>years</th>
                  <th>result</th>
                </tr>
              </thead>
              <tbody>
                {education.map((e) => (
                  <tr key={e.institution}>
                    <td>{e.institution}</td>
                    <td>{e.credential}</td>
                    <td>{e.years}</td>
                    <td className="grade">{e.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
