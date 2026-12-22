const Navbar = () => (
  <header className="nav" data-nav>
    <div className="nav-inner">
      {/* A plain link to the page itself, so it loads afresh from the top */}
      <a href="/" className="nav-logo">
        lxppyter.
      </a>
      <p className="nav-motto">Just the source.</p>
    </div>
  </header>
);

export default Navbar;
