const Navbar = () => (
  <header className="nav" data-nav>
    <div className="nav-inner">
      <div className="nav-start">
        {/* A plain link to the page itself, so it loads afresh from the top */}
        <a href="/" className="nav-logo">
          lxppyter.
        </a>
        <nav className="nav-tabs" aria-label="Site">
          <a href="/" aria-current="page">
            Home
          </a>
          <a href="/learning/">Learning</a>
        </nav>
      </div>
      <p className="nav-motto">Just the source.</p>
    </div>
  </header>
);

export default Navbar;
