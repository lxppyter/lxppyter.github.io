const LEARNING = 'https://lxppyter.github.io/learning/';

// The numbers come from each guide's own home page.
const guides = [
  {
    slug: 'muninn',
    name: 'Muninn',
    field: 'PostgreSQL 19.0',
    summary:
      'The official PostgreSQL documentation, chapter by chapter, with output from a real server.',
    stats: [
      ['34', 'chapters'],
      ['254', 'pages'],
    ],
  },
  {
    slug: 'huginn',
    name: 'Huginn',
    field: 'System design',
    summary:
      'From a single server to millions of users, with scenarios, trade-offs and rough estimates.',
    stats: [
      ['9', 'stages'],
      ['104', 'lessons'],
    ],
  },
  {
    slug: 'argus-panoptes',
    name: 'Argus Panoptes',
    field: 'Algorithms',
    summary:
      'Data structures and problem-solving patterns, each solution run and checked in six languages.',
    stats: [
      ['79', 'topics'],
      ['6', 'languages'],
    ],
  },
  {
    slug: 'docker-notes',
    name: 'Docker Notes',
    field: 'Containers',
    summary:
      'Docker from scratch: what every command does and what it prints, with PostgreSQL examples.',
    stats: [
      ['16', 'sections'],
      ['29', 'Docker'],
    ],
  },
];

const pad = (n) => String(n).padStart(2, '0');

const Guide = ({ guide, index }) => (
  <li className="guide" data-guide>
    <a href={`${LEARNING}${guide.slug}/`} className="guide-link">
      {/* Four hairlines that draw the frame on hover */}
      <span className="guide-edge is-a" aria-hidden="true" />
      <span className="guide-edge is-b" aria-hidden="true" />
      <span className="guide-head">
        <span>{`${pad(index + 1)} / ${pad(guides.length)}`}</span>
        <span>{guide.field}</span>
      </span>
      <span className="guide-name">{guide.name}</span>
      <span className="guide-summary">{guide.summary}</span>
      <span className="guide-stats">
        {guide.stats.map(([value, unit]) => (
          <span key={unit} className="guide-stat">
            <span className="guide-value" data-value={value}>
              {value}
            </span>
            <span className="guide-unit">{unit}</span>
          </span>
        ))}
      </span>
      <span className="guide-foot">
        <span>Turkish</span>
        <span className="guide-open">[ Open ]</span>
      </span>
    </a>
  </li>
);

const Learning = () => (
  <section id="learning" className="learning" aria-labelledby="learning-title">
    <div className="learning-head">
      <h2 id="learning-title" className="label">
        Learning
      </h2>
      <a href={LEARNING} className="learning-all">
        {`[ ${guides.length} guides / view all ]`}
      </a>
    </div>

    <p className="learning-lead">
      Guides written from the source. <em>In Turkish.</em>
    </p>

    <ol className="guides">
      {guides.map((guide, index) => (
        <Guide key={guide.slug} guide={guide} index={index} />
      ))}
    </ol>
  </section>
);

export default Learning;
