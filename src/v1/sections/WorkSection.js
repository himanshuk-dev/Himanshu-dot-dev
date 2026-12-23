import React, { useState } from 'react';
import { Link } from 'react-router';
import { withV1BasePath } from '../../common/siteMeta';
import './workSection.css';

function ProjectCard({ project }) {
  return (
    <article className="v1-work-card">
      <Link className="project-card-link" to={withV1BasePath(`/projects/${project.id}`)} aria-labelledby={`project-title-${project.id}`}>
        <img className="project-card-image" loading="lazy" src={project.image} alt={project.imageAlt || ''} width="640" height="360" />
        <h3 id={`project-title-${project.id}`}>{project.title}</h3>
        <p>{project.description}</p>
        <dl className="project-card-meta">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Stack</dt><dd>{project.techStack}</dd></div>
        </dl>
        {project.impact.length > 0 && <div className="project-card-impact"><p className="v1-label">Outcome & scope</p><ul>{project.impact.map(item => <li key={item}>{item}</li>)}</ul></div>}
        <span className="v1-card-cta">Explore case study <span aria-hidden="true">→</span></span>
      </Link>
    </article>
  );
}

export default function WorkSection({ featuredProjects, additionalProjects = [] }) {
  const [track, setTrack] = useState('All work');
  const tracks = ['All work', 'Full-stack', 'Applied AI', 'Infrastructure', 'Developer tools'];
  const matches = project => track === 'All work' || project.tracks.includes(track);
  const featured = featuredProjects.filter(matches);
  const additional = additionalProjects.filter(matches);

  return (
    <section className="v1-section v1-work" id="v1-work" aria-labelledby="work-title">
      <div className="v1-section-inner">
        <h2 id="work-title">Selected engineering work</h2>
        <p className="v1-section-lead">Three perspectives on engineering: reliable developer tools, full-stack product delivery and local AI infrastructure.</p>
        <div className="engineering-filters" role="group" aria-label="Filter projects by engineering area">
          {tracks.map(item => <button type="button" key={item} aria-pressed={track === item} onClick={() => setTrack(item)}>{item}</button>)}
        </div>
        <p className="engineering-results" role="status">{featured.length} featured case {featured.length === 1 ? 'study' : 'studies'} · {additional.length} more {additional.length === 1 ? 'project' : 'projects'}</p>
        <div className="v1-work-grid v1-featured-grid">{featured.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        <details className="additional-projects" key={track}>
          <summary>More projects & experiments ({additional.length})</summary>
          <p>Further application work and an experimental portfolio assistant. Each page describes its own scope and limitations.</p>
          <div className="v1-work-grid">{additional.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        </details>
      </div>
    </section>
  );
}
