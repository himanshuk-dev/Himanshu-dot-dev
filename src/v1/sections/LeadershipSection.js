import React from 'react';
import { leadership, initiatives, roadmapProjects } from '../../content/leadership';
export default function LeadershipSection() {
  return <>
    <section className="v1-section" id="v1-leadership" aria-labelledby="leadership-title">
      <div className="v1-section-inner">
        <p className="v1-eyebrow">Beyond individual delivery</p>
        <h2 id="leadership-title">Technical leadership & developer experience.</h2>
        <p className="v1-section-lead">Helping teams build, share knowledge and deliver software with clearer engineering practices.</p>
        <div className="engineering-competencies">{leadership.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
        <h3>Professional engineering initiatives</h3>
        <p>Selected areas of work at Shared Services Canada. Descriptions are intentionally limited to public professional scope.</p>
        <div className="engineering-competencies">{initiatives.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
    <section className="v1-section" id="v1-roadmap" aria-labelledby="roadmap-title">
      <div className="v1-section-inner">
        <p className="v1-eyebrow">What comes next</p><h2 id="roadmap-title">Building & exploring.</h2>
        <div className="engineering-competencies">{roadmapProjects.map(item => <article key={item.name}><span className="v1-label">{item.status}</span><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
      </div>
    </section>
  </>;
}
