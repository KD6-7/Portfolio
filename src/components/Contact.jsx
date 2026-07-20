import { personal } from "../data/portfolio";

export default function Contact() {
  return (
    <footer className="footer" id="contact">
      <div className="page footer-in">
        <p className="endmark">
          <span className="red">{"// end of draft"}</span> — comments welcome
        </p>
        <h2>
          Every good system deserves <em>a good sentence.</em>
        </h2>
        <p className="sub">
          Internships, entry-level roles, writing gigs, or an argument about movies — my inbox
          handles all four.
        </p>
        <a className="mail" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
        <div className="footer-cols">
          <a href={personal.github} target="_blank" rel="noreferrer">github ↗</a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer">linkedin ↗</a>
          <a href={personal.blog} target="_blank" rel="noreferrer">blog ↗</a>
          <a href={personal.phoneHref}>{personal.phone}</a>
          <span>{personal.location}</span>
        </div>
        <p className="colophon">
          <span>© 2026 Nihal N — written, then edited</span>
          <span>set in Newsreader &amp; IBM Plex Mono</span>
        </p>
      </div>
    </footer>
  );
}
