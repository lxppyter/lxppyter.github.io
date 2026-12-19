const chapters = [
  {
    title: '01 / The Decay of Understanding',
    lead: (
      <>
        Modern engineering is surrendering its intellectual autonomy to{' '}
        <em>automated convenience</em>.
      </>
    ),
    body: 'Borrowed intelligence is not yours. When the system breaks, it will not be there to explain it.',
  },
  {
    title: '02 / The Principle',
    lead: (
      <>
        We do not reject tools. We reject the <em>abdication of thought</em>.
      </>
    ),
    body: 'AI is a tool, not a colleague. It can speed up your work. It cannot understand it for you.',
  },
  {
    title: '03 / The Standard',
    lead: (
      <>
        Stripping away abstraction. Returning to ground truth.{' '}
        <em>Just the source.</em>
      </>
    ),
    body: 'Read the source. Run it. Break it. You are human as long as you keep learning.',
  },
];

const About = () => (
  <section id="about" className="about" aria-labelledby="about-title">
    <div className="about-head">
      <h2 id="about-title" className="label">
        About lxppyter
      </h2>
      <p>Manifesto // Ground Truth</p>
      <p className="about-source">// Just the source.</p>
    </div>

    <div className="chapters">
      {chapters.map(({ title, lead, body }) => (
        <article key={title} className="chapter">
          <h3>{title}</h3>
          <p className="lead" data-lead>
            {lead}
          </p>
          <p className="chapter-body">{body}</p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
