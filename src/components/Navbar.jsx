export default function Navbar() {
  return (
    <header className="topbar">
      <div className="page topbar-in">
        <a className="wordmark" href="#top">
          Nihal N<span className="red">.</span>
        </a>
        <nav className="topnav" aria-label="Sections">
          <a href="#about">about</a>
          <a href="#built">built</a>
          <a href="#written">written</a>
          <a href="#hiring">hiring</a>
          <a href="#contact">contact</a>
        </nav>
      </div>
    </header>
  );
}
