import React from 'react';
import { certifications, education, training } from '../content/profile';
import './background.css';

const groups = {
  certifications: { title: 'Certifications', items: certifications },
  education: { title: 'Education', items: education },
  training: { title: 'Professional training', items: training },
};

export default function Qualifications({ headingLevel = 3, trainingFirst = false }) {
  const Heading = `h${headingLevel}`;
  const order = trainingFirst
    ? ['training', 'education', 'certifications']
    : ['certifications', 'education', 'training'];

  return (
    <div className="background-qualifications">
      {order.map(id => {
        const group = groups[id];
        return (
          <section
            key={id}
            className={`qualification-group${id === 'training' ? ' qualification-group--training' : ''}`}
            aria-labelledby={`${id}-title`}
            id={`v1-${id}`}
          >
            <Heading id={`${id}-title`}>{group.title}</Heading>
            <ul className={`qualification-list${id === 'training' ? ' training-list' : ''}`}>
              {group.items.map(item => (
                <li key={item.id}>
                  <strong>{item.name}</strong>
                  {item.institution && <span>{item.institution}</span>}
                  {item.period && <span className="background-date">{item.period}</span>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
