import latencyShot from "../../assets/projects/inc-latency.svg";
import dataLossShot from "../../assets/projects/inc-data-loss.svg";
import accessShot from "../../assets/projects/inc-access.svg";

const REPO = "https://github.com/lxppyter";

// Every lab is written up as an incident: what broke, how it was found, and
// the number that proves it was fixed. Open incidents go last: the hover
// preview matches rows and screenshots by their position.
const projects = [
  {
    id: 1,
    title: "Slow Query.",
    severity: "SEV-1",
    metric: { before: "p95", count: 430, after: "× faster" },
    stack: "pg_stat_statements • EXPLAIN • B-tree",
    image: latencyShot,
    imageSmall: latencyShot,
    postmortemLink: `${REPO}/postgresql-performance-incident-response/blob/main/docs/incident-report.md`,
    codeLink: `${REPO}/postgresql-performance-incident-response`,
  },
  {
    id: 2,
    title: "Data Loss.",
    severity: "SEV-1",
    metric: { before: "", count: 12, after: " / 12 verified · RTO 28 min" },
    stack: "pg_dump • pg_restore • checksums",
    image: dataLossShot,
    imageSmall: dataLossShot,
    postmortemLink: `${REPO}/postgresql-backup-disaster-recovery/blob/main/docs/RECOVERY_RUNBOOK.md`,
    codeLink: `${REPO}/postgresql-backup-disaster-recovery`,
  },
  {
    id: 3,
    title: "Lockdown.",
    severity: "SEV-2",
    metric: { before: "", count: 17, after: " / 17 tests passed" },
    stack: "Roles • SCRAM-SHA-256 • Least privilege",
    image: accessShot,
    imageSmall: accessShot,
    postmortemLink: `${REPO}/postgresql-secure-administration/blob/main/docs/RUNBOOK.md`,
    codeLink: `${REPO}/postgresql-secure-administration`,
  },
  {
    id: 4,
    title: "UNIEM",
    status: "Open · In development",
  },
];

const resolved = projects.filter(({ status }) => !status).length;
const open = projects.length - resolved;

const STRIPS = 8;

/**
 * One horizontal slice of the preview, overlapping the next by a hair. Each is
 * only as tall as its slice, so moving it costs next to nothing.
 */
const stripStyle = (image, i) => {
  const top = (i / STRIPS) * 100;
  const height = Math.min(100 / STRIPS + 0.4, 100 - top);
  return {
    top: `${top}%`,
    height: `${height}%`,
    backgroundImage: `url(${image})`,
    backgroundSize: `100% ${10000 / height}%`,
    backgroundPosition: `0 ${(top / (100 - height)) * 100}%`,
  };
};

const ProjectLink = ({ href, label, title }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      [ {label} ]<span className="sr-only"> {title}</span>
    </a>
  ) : (
    <span className="is-unavailable" title={`${label} not available`}>
      [ {label} ]<span className="sr-only"> not available</span>
    </span>
  );

const Project = ({ project, index }) => (
  <li className="project" data-project>
    <span className="project-fill" aria-hidden="true" data-fill />
    <span className="project-index">
      {`INC-${String(index + 1).padStart(3, "0")}`}
    </span>
    <h3 data-title>{project.title}</h3>

    <div className="project-meta">
      {project.severity && (
        <p className="project-category">
          {project.severity} · <span data-state>Resolved</span>
        </p>
      )}
      {project.metric && (
        <p className="project-metric">
          {project.metric.before && `${project.metric.before} ▸ `}
          <span data-count={project.metric.count}>{project.metric.count}</span>
          {project.metric.after}
        </p>
      )}
      {project.stack && <p className="project-stack">{project.stack}</p>}
      <p className="project-links" data-links>
        {project.status ? (
          <span className="is-status">{project.status}</span>
        ) : (
          <>
            <ProjectLink
              href={project.postmortemLink}
              label="Postmortem"
              title={project.title}
            />
            <ProjectLink
              href={project.codeLink}
              label="Source"
              title={project.title}
            />
          </>
        )}
      </p>
    </div>

    {/* For touch screens, and for visitors without motion or JavaScript */}
    {project.image && (
      <div className="project-shot shot" data-shot>
        <img
          sizes="(max-width: 899px) 92vw, 28rem"
          srcSet={`${project.imageSmall} 800w, ${project.image} 1600w`}
          src={project.image}
          width="1600"
          height="900"
          alt={`${project.title} incident evidence`}
          loading="lazy"
          decoding="async"
        />
      </div>
    )}
  </li>
);

/**
 * With a mouse, one preview stays just behind the pointer. Each layer has one job:
 * .preview follows and bends, the mask opens, the inner layer lags behind,
 * every screenshot is cut into strips that glitch into place, and a red
 * curtain leads each one in.
 */
const Preview = () => (
  <div className="preview" aria-hidden="true" data-preview>
    <div className="preview-mask" data-preview-mask>
      <div className="preview-inner" data-preview-inner>
        {projects.filter(({ image }) => image).map(({ id, imageSmall }) => (
          <div
            key={id}
            className="preview-slide"
            data-slide
            data-image={imageSmall}
          >
            {Array.from({ length: STRIPS }, (_, i) => (
              <div
                key={i}
                className="preview-strip"
                style={stripStyle(imageSmall, i)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="preview-curtain" data-preview-curtain />
    </div>
  </div>
);

const Work = () => (
  <section id="work" className="work" aria-labelledby="work-title" data-work>
    <div className="work-head">
      <h2 id="work-title" className="label">
        Incident Log
      </h2>
      <span>{`[ ${resolved} resolved / ${open} open ]`}</span>
    </div>

    <ol className="projects" data-projects>
      {projects.map((project, index) => (
        <Project key={project.id} project={project} index={index} />
      ))}
    </ol>
    <Preview />
  </section>
);

export default Work;
