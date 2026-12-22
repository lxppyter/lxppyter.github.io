const chapters = [
  {
    title: '01 / The Decay of Understanding',
    lead: (
      <>
        Modern engineering is surrendering its intellectual autonomy to{' '}
        <em>automated convenience</em>.
      </>
    ),
    body: 'Borrowed intelligence breeds fragile command. It is not yours, and it never was. When complex architectures fracture, black-box dependency guarantees paralysis: the tool that wrote the system will not be there to explain it, and neither will the people who never read it.',
  },
  {
    title: '02 / The Principle',
    lead: (
      <>
        I do not reject tools. I reject the <em>abdication of thought</em>.
      </>
    ),
    body: 'Automation exists to accelerate execution, not to replace architectural judgment. AI is a tool, not a colleague. It can speed up your work, but it cannot understand it for you. Mastery demands total ownership of the underlying execution. If you cannot defend a line without asking the machine, that line is not yours.',
  },
  {
    title: '03 / The Standard',
    lead: (
      <>
        Stripping away abstraction. Returning to ground truth.{' '}
        <em>Just the source.</em>
      </>
    ),
    body: 'I work from raw specifications, internal execution models, and empirical behavior. No superficial advice. No high-level abstractions. No summaries of summaries. Read the source. Run it. Break it. Then explain why it broke. You are human as long as you keep learning.',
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
