const channels = [
  { name: "GitHub", role: "Source", href: "https://github.com/lxppyter" },
  { name: "X", role: "Tweets", href: "https://x.com/lxppyter" },
];

const Contact = () => (
  <section id="contact" className="contact" aria-labelledby="contact-title">
    <p className="contact-tag">FINAL // System Distribution</p>
    <h2 id="contact-title">
      Get off their shoulders. <br />
      <em>Then we talk.</em>
    </h2>

    <div className="contact-grid">
      <div className="contact-copy">
        <p>
          lxppyter operates strictly as an independent research initiative. I
          do not accept client projects or external consulting.
        </p>
        <p>
          AI is a tool, not a colleague. If you can do nothing without it, we
          have nothing to discuss.
        </p>
        <p>
          If you build, break and understand your own systems, I want to work
          with you.
        </p>
      </div>

      <ul className="channels">
        {channels.map(({ name, role, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <span className="channel-name">{name}</span>
              <span className="channel-role">// {role}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M8 5h11v11" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;
