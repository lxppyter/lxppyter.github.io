import muninnImg from "../../assets/projects/muninn.webp";
import muninnSmall from "../../assets/projects/muninn-800.webp";
import uniemImg from "../../assets/projects/uniem.webp";
import uniemSmall from "../../assets/projects/uniem-800.webp";
import ottricImg from "../../assets/projects/ottric.webp";
import ottricSmall from "../../assets/projects/ottric-800.webp";
import kivvatImg from "../../assets/projects/kivvat.webp";
import kivvatSmall from "../../assets/projects/kivvat-800.webp";
import argusImg from "../../assets/projects/argus-panoptes.webp";
import argusSmall from "../../assets/projects/argus-panoptes-800.webp";

const projects = [
  {
    id: 0,
    title: "Muninn.",
    category: "PostgreSQL 19 Docs in Turkish",
    stack: "NextJS • MDX • PostgreSQL 19 • Docker",
    image: muninnImg,
    imageSmall: muninnSmall,
    codeLink: "https://github.com/lxppyter/muninn",
    previewLink: "https://lxppyter.github.io/muninn/",
  },
  {
    id: 1,
    title: "Uniem SaaS",
    category: "Full-Stack SaaS Development",
    stack: "TS • NestJS • NextJS • PostgreSQL",
    image: uniemImg,
    imageSmall: uniemSmall,
    codeLink: "https://github.com/lxppyter/uniem-saas",
    previewLink: null,
  },
  {
    id: 2,
    title: "Ottric.",
    category: "Security for Everyone",
    stack: "NextJS • NestJS • PostgreSQL • TS",
    image: ottricImg,
    imageSmall: ottricSmall,
    codeLink: "https://github.com/lxppyter/Ottric",
    previewLink: null,
  },
  {
    id: 3,
    title: "Kivvat",
    category: "Zero-Data Access | Agentless",
    stack: "NestJS • NextJS • AWS/Azure/GCP SDK • PostgreSQL/Prisma",
    image: kivvatImg,
    imageSmall: kivvatSmall,
    codeLink: "https://github.com/lxppyter/kivvat",
    previewLink: null,
  },
  {
    id: 4,
    title: "Argus Panoptes",
    category: "DS & Algorithms",
    stack: "TS • Framer • Shiki • NextJS",
    image: argusImg,
    imageSmall: argusSmall,
    codeLink: "https://github.com/lxppyter/argus-panoptes",
    previewLink: "https://lxppyter.github.io/argus-panoptes/",
  },
];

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
    <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
    <h3 data-title>{project.title}</h3>

    <div className="project-meta">
      <p className="project-category">{project.category}</p>
      <p className="project-stack">{project.stack}</p>
      <p className="project-links" data-links>
        <ProjectLink
          href={project.codeLink}
          label="Code"
          title={project.title}
        />
        <ProjectLink
          href={project.previewLink}
          label="Preview"
          title={project.title}
        />
      </p>
    </div>

    {/* For touch screens, and for visitors without motion or JavaScript */}
    <div className="project-shot shot" data-shot>
      <img
        sizes="(max-width: 899px) 92vw, 28rem"
        srcSet={`${project.imageSmall} 800w, ${project.image} 1600w`}
        src={project.image}
        width="1600"
        height="900"
        alt={`${project.title} home page`}
        loading="lazy"
        decoding="async"
      />
    </div>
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
        {projects.map(({ id, imageSmall }) => (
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
        Selected Work
      </h2>
      <span>[ {projects.length} ]</span>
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
