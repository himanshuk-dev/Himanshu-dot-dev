import React from 'react';
import { earlierExperience } from '../../content/profile';
import '../background.css';

export default function EarlierExperienceSection() {
  const [recent, ...earlier] = earlierExperience;
  return (
    <section className="v1-section earlier-experience" id="v1-earlier-experience" aria-labelledby="earlier-experience-title">
      <div className="v1-section-inner">
        <p className="v1-eyebrow">An operations foundation</p>
        <h2 id="earlier-experience-title">Earlier IT experience</h2>
        <p>Before moving into software engineering, I worked in technical support, system administration and IT operations.</p>
        <article className="earlier-experience-feature">
          <p className="background-date">{recent.date}</p>
          <h3>{recent.company}</h3>
          <p className="background-role">{recent.role}</p>
          <p>{recent.description}</p>
          <ul>{recent.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
        <div className="earlier-experience-grid">
          {earlier.map(item => (
            <article key={item.id}>
              <p className="background-date">{item.date}</p>
              <h3>{item.company}</h3>
              <p className="background-role">{item.role}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
