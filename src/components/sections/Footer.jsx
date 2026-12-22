const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-info">
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} lxppyter. | All Rights Reserved.
        </p>
        <p className="footer-notice">
          All specifications, research, and technical assets are proprietary to
          lxppyter. Derive your own reasoning.
        </p>
        <p>[ JUST THE SOURCE ]</p>
      </div>

      {/*
        In bold Playfair Display the word's ink is 971 units tall, from the
        top of the l to the foot of the p. The viewBox keeps the top 85%
        (825), so the last 15% sinks below the edge of the page.
      */}
      <svg
        className="footer-mark"
        viewBox="20 -783 3861 825"
        aria-hidden="true"
      >
        <text textLength="3889" lengthAdjust="spacingAndGlyphs">
          lxppyter
        </text>
      </svg>
    </footer>
  );
};

export default Footer;
