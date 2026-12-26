import React from 'react';
import { Link } from 'react-router';
import V1Nav from './V1Nav';
import { profile, competencies, earlierExperience } from '../content/profile';
import { timelineHighlights, featuredProjectKeys } from '../content/portfolio';
import { leadership } from '../content/leadership';
import Qualifications from './Qualifications';
import { getProjectRecord } from '../content/projects';
import './resumePage.css';

const selectedProjects = featuredProjectKeys.map(getProjectRecord);

export default function ResumePage() {
  return (
    <div className="v1-page">
      <a className="engineering-skip" href="#resume-main">Skip to resume</a>
      <V1Nav />
      <main className="resume-page" id="resume-main">
        <div className="resume-actions">
          <button type="button" onClick={() => window.print()}>Print or save as PDF</button>
          <Link to="/v1#v1-work">Explore case studies</Link>
        </div>
        <header>
          <p className="v1-eyebrow">{profile.designation} · {profile.location}</p>
          <h1>{profile.name}</h1>
          <p><strong>{profile.experienceSummary}</strong></p>
          <p>{profile.summary}</p>
          <p><a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a> · <a href={profile.contact.linkedin}>LinkedIn</a> · <a href={profile.contact.github}>GitHub</a> · <a href="https://himanshu.dev">himanshu.dev</a></p>
        </header>
        <section>
          <h2>Engineering competencies</h2>
          {competencies.map(item => <p key={item.id}><strong>{item.title}:</strong> {item.skills.join(', ')}</p>)}
        </section>
        <section>
          <h2>Professional experience</h2>
          {timelineHighlights.slice(0, 5).map(item => (
            <article key={item.id}>
              <h3>{item.role} · {item.company}</h3>
              <p className="resume-date">{item.date}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </section>
        <section>
          <h2>Earlier IT experience</h2>
          {earlierExperience.map(item => (
            <article key={item.id}>
              <h3>{item.role} · {item.company}</h3>
              <p className="resume-date">{item.date}</p>
              <p>{item.description}</p>
              {item.contributions && <ul>{item.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul>}
            </article>
          ))}
        </section>
        <section>
          <h2>Technical leadership</h2>
          <ul>{leadership.slice(0, 3).map(item => <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>)}</ul>
        </section>
        <section>
          <h2>Selected engineering projects</h2>
          {selectedProjects.map(project => (
            <article key={project.id}>
              <h3><Link to={`/v1/projects/${project.id}`}>{project.projectName}</Link></h3>
              <p>{project.description}</p>
            </article>
          ))}
        </section>
        <Qualifications headingLevel={2} trainingFirst />
      </main>
    </div>
  );
}
