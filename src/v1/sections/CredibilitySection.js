import professionalImpact from "../../content/professionalImpact.json";
import { publishedMetrics } from "../../content/impact.mjs";
import React, { useEffect, useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
export default function CredibilitySection({
  timelineHighlights
}) {
  const journey = useRef(null);
  useEffect(() => {
    const list = journey.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const readingLine = window.innerHeight * 0.62;
      const progress = Math.max(0, Math.min(1, (readingLine - rect.top) / Math.max(1, rect.height)));
      list.style.setProperty('--journey-progress', progress);
      list.querySelectorAll('.journey-stop').forEach(stop => {
        stop.classList.toggle('is-reached', stop.getBoundingClientRect().top < readingLine);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, {
      passive: true
    });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return <Box component="section" className="v1-section v1-journey" id="v1-timeline" aria-labelledby="journey-title">
    <Container className="v1-section-inner journey-layout" disableGutters maxWidth={false}>
      <div className="journey-intro"><p className="v1-eyebrow">The journey so far</p><Typography component="h2" id="journey-title">Professional experience</Typography><p>Learning, building and taking on new challenges. Follow the thread through my work, with the latest chapter first.</p><span className="journey-direction" aria-hidden="true">Follow the timeline ↓</span></div>
      <ol className="journey-track" ref={journey} aria-label="Professional experience, latest first">
        {timelineHighlights.map((item, index) => {
          const impact = professionalImpact.find(role => role.id === item.id);
          const metrics = publishedMetrics(impact);
          const headlineMetrics = metrics.filter(metric => metric.prominence === 'headline');
          const detailMetrics = metrics.filter(metric => metric.prominence !== 'headline');
          return <li className="journey-stop" key={item.id}>
          <span className="journey-node" aria-hidden="true" />
          <div className="journey-chapter"><p className="journey-date">{item.date}{index === 0 && <span className="journey-current">Current chapter</span>}</p><Typography component="h3">{item.company}</Typography><p className="journey-role">{item.role}</p><p className="journey-story">{item.description}</p>
            {impact && <div className="journey-impact"><p className="journey-impact-label">Contribution & impact</p><p>{impact.outcomes.join(' ')}</p>{headlineMetrics.length > 0 && <dl className="journey-metrics">{headlineMetrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.status === 'estimate' && <span className="journey-metric-estimate">Estimated </span>}{metric.status === 'reported' && <span className="journey-metric-estimate">Résumé-reported </span>}<strong>{metric.value}</strong><span>{metric.period}</span><p>{metric.basis}</p></dd></div>)}</dl>}{headlineMetrics.length > 0 && <p className="journey-measure-note">{impact.displayNote || 'Owner-reported contribution measures'}</p>}</div>}
            {item.impact?.length > 0 && <details className="journey-details"><summary>Inside this chapter <span aria-hidden="true">↗</span></summary><ul>{item.impact.map(impact => <li key={impact}>{impact}</li>)}</ul>{detailMetrics.length > 0 && <div className="journey-evidence-details"><h4>Additional contribution measures</h4><ul>{detailMetrics.map(metric => <li key={metric.label}><strong>{metric.value} {metric.label}</strong> · {metric.period}<p>{metric.basis}</p></li>)}</ul></div>}{impact?.scopeNote && <p className="journey-measure-note">{impact.scopeNote}</p>}</details>}
          </div>
        </li>;
        })}
      </ol>
    </Container>
  </Box>;
}
