const channels = [
  { name: "GitHub", role: "Source", href: "https://github.com/lxppyter" },
  { name: "X", role: "Tweets", href: "https://x.com/lxppyter" },
  { name: "Threads", role: "Posts", href: "https://www.threads.com/@lxppyter" },
];

const Contact = () => (
  <section id="contact" className="contact" aria-labelledby="contact-title">
    <p className="contact-tag">FINAL // System Distribution</p>
    <h2 id="contact-title">
      Built for infrastructure. <br />
      <em>Not for hire.</em>
    </h2>

    <div className="contact-grid">
      <div className="contact-copy">
        <p>
          lxppyter operates strictly as an independent research initiative. We
          do not accept client projects or external consulting. Follow the
          primary research pipeline across official channels.
        </p>
        <p>
          Research and execution reserved strictly for fundamental system
          mechanics, absolute architectural control, and empirical ground
          truth.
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
