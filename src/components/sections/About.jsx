const chapters = [
  {
    title: '01 / The Decay of Understanding',
    lead: (
      <>
        Modern engineering is surrendering its intellectual autonomy to{' '}
        <em>automated convenience</em>.
      </>
    ),
    body: 'Borrowed intelligence breeds fragile command. When complex architectures fracture, black-box dependency guarantees paralysis.',
  },
  {
    title: '02 / The Principle',
    lead: (
      <>
        We do not reject tools. We reject the <em>abdication of thought</em>.
      </>
    ),
    body: 'Automation exists to accelerate execution, not to replace architectural judgment. Mastery demands total ownership of the underlying execution.',
  },
  {
    title: '03 / The Standard',
    lead: (
      <>
        Stripping away abstraction. Returning to ground truth.{' '}
        <em>Just the source.</em>
      </>
    ),
    body: 'We work from raw specifications, internal execution models, and empirical behavior. No superficial advice. No high-level abstractions.',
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
