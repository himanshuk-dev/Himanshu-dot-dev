import React from 'react';
import { Link } from 'react-router-dom';

const competencies = [
  ['01', 'Software engineering', 'Applications built around clear boundaries, useful interfaces and maintainable APIs.', 'Remplr', 'remplr'],
  ['02', 'Applied AI', 'Connecting AI capabilities to practical applications, with explicit privacy and operational boundaries.', 'HomeAI', 'homeai'],
  ['03', 'Platform & infrastructure', 'Self-hosted services, isolated workloads and an honest account of reliability trade-offs.', 'HomeAI architecture', 'homeai'],
  ['04', 'Developer experience', 'Tools that make complex workflows easier to inspect, recover and repeat.', 'CtxSplice', 'ctxsplice'],
];
export default function CompetenciesSection() {
  return <section className="v1-section engineering-expertise" id="v1-skills" aria-labelledby="expertise-title">
    <div className="v1-section-inner">
      <p className="v1-eyebrow">Capabilities, connected to evidence</p>
      <h2 id="expertise-title">Engineering across the stack.</h2>
      <div className="engineering-competencies">{competencies.map(([number, title, description, label, slug]) => <article key={number}>
        <span className="engineering-index">{number}</span><h3>{title}</h3><p>{description}</p>
        <Link to={`/v1/projects/${slug}`}>Explore {label} <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="engineering-leadership"><h3>Technical leadership</h3><p>Technical direction starts with clear decisions, shared understanding and thoughtful review. Explore my professional experience and approach below.</p><a href="#v1-timeline">Professional background ↓</a></div>
    </div>
  </section>;
}
