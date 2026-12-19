import { competencies } from "../../content/profile";
import React from 'react';
import { Link } from 'react-router-dom';

export default function CompetenciesSection() {
  return <section className="v1-section engineering-expertise" id="v1-skills" aria-labelledby="expertise-title">
    <div className="v1-section-inner">
      <p className="v1-eyebrow">Capabilities, connected to evidence</p>
      <h2 id="expertise-title">Engineering across the stack.</h2>
      <div className="engineering-competencies">{competencies.map(({id, title, description, evidence, project, skills}, index) => <article key={id}>
        <span className="engineering-index">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p>
        <ul className="engineering-skill-list">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        <Link to={`/v1/projects/${project}`}>Explore {evidence} <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="engineering-leadership"><h3>Technical leadership</h3><p>Technical direction starts with clear decisions, shared understanding and thoughtful review. Explore my professional experience and approach below.</p><a href="#v1-timeline">Professional background ↓</a></div>
    </div>
  </section>;
}
