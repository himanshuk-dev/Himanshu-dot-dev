import React from "react";
import "./projectEvidence.css";

const ProjectEvidence = ({ project }) => {
  if (!project.pipeline) return null;
  return (
    <section className="project-evidence" aria-label={`${project.projectName} architecture and validation`}>
      <p className="project-evidence-tagline">{project.tagline}</p>
      <ul className="project-evidence-badges" aria-label="Project categories and technologies">
        {[...project.categories, ...project.technologies].map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <h2>One graph. Deliberate migration.</h2>
      <p>Source ingestion, canonical models, privacy processing, user interaction and destination adapters have separate responsibilities. Checkpoints track migration state; readback and independent auditing verify the result.</p>
      <ol className="project-evidence-pipeline" aria-label="Conversation processing pipeline">
        {project.pipeline.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")} → </span>{step}</li>)}
      </ol>
      <p>Markdown and canonical JSON exports branch off at the adapter stage without connecting to Open WebUI. The canonical graph reduces coupling between source and destination platforms; additional platform adapters are a future extension.</p>
      <h2>Choose what moves</h2>
      <p>Ingest ZIP or JSON exports; search, preview, filter and bulk-select conversations in Studio. Map projects explicitly, configure redaction, and export Markdown or canonical JSON. For connected migration, create or reuse folders, track duplicate markers, resume from preserved state, and download verification reports.</p>
      <h2>Real-world validation, with a defined scope</h2>
      <p>Developed against my personal conversation archive. These results describe the selected migration subset, not the entire source archive.</p>
      <dl className="project-evidence-metrics">
        {project.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
      </dl>
      <p>A read-only rerun proposed zero new imports or folders. One message lost three NUL characters through destination sanitization and was reported as verified with transformations. This is validation for one archive/account and the supported graph contract, not a claim of lossless or universal migration.</p>
      <a href={`${project.github}/blob/main/docs/release-readiness.md`} target="_blank" rel="noopener noreferrer">Read the validation evidence and limitations ↗</a>
      <h2>Local by design</h2>
      <p>Offline export requires no CtxSplice account, telemetry or external migration service. Privacy rules run before output. Connected migration is optional and requires a reviewed plan before selected processed conversations are sent to your destination.</p>
      <figure>
        <a href={project.backgroundImage} target="_blank" rel="noopener noreferrer" aria-label="Open full-size CtxSplice Studio screenshot">
          <img src={project.backgroundImage} alt={project.imageAlt} loading="lazy" width="1488" height="959" />
        </a>
        <figcaption>Actual Studio screenshot from the public CtxSplice repository. The documentation website does not accept archives or API keys; install and run the migration app locally.</figcaption>
      </figure>
      <div className="project-evidence-links">
        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Explore Project ↗</a>
        <a href={project.github} target="_blank" rel="noopener noreferrer">View Source Code ↗</a>
      </div>
    </section>
  );
};
export default ProjectEvidence;
