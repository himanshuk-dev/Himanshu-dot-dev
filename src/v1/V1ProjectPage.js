import DemoVideo from "../project/DemoVideo";
import ProjectEvidence from "../project/ProjectEvidence";
import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import V1Nav from "./V1Nav";
import { Link } from "react-router";
import { withDeploymentPath } from "../common/siteMeta";
import "./v1Project.css";

function CaseStudySummary({ project }) {
  if (!project.caseStudy) return null;
  const { problem, decisions, validation } = project.caseStudy;
  return (
    <section className="v1-project-section case-study-decisions" aria-labelledby="case-decisions-title">
      <h2 id="case-decisions-title">Problem, decisions & outcome</h2>
      <p>{problem}</p>
      <dl>
        {decisions.map(item => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
      {project.outcome && <><h3>Delivered outcome</h3><p>{project.outcome}</p></>}
      <h3>Validation & limits</h3>
      <p>{validation}</p>
    </section>
  );
}

const V1ProjectPage = ({ projectData }) => {
  const {
    projectName,
    description,
    demoVideo,
    github,
    liveLink,
    API,
    role,
    techStack,
    timeline,
    architecture,
    dbSchema,
    customerJourney,
    componentStructure,
    devFlow,
    keyChallenges,
    learnings,
    notes,
    backgroundImage,
    badge,
  } = projectData;

  const links = [
    { label: projectData.liveLinkLabel || "Live Site", href: liveLink },
    { label: projectData.githubLabel || "GitHub", href: github },
    { label: "API", href: API },
  ].filter((link) => link.href);

  const processImages = [
    { label: "Architecture", src: architecture },
    { label: "Database Schema", src: dbSchema },
    { label: "Customer Journey", src: customerJourney },
    { label: "Component Design", src: componentStructure },
  ].filter((item) => item.src);

  const sections = [
    ...(projectData.caseStudy ? [{ id: 'case-decisions-title', label: 'Decisions & outcome' }] : []),
    { id: 'case-approach', label: 'Engineering approach' },
    ...(keyChallenges?.length ? [{ id: 'case-challenges', label: 'Challenges' }] : []),
    ...(learnings?.length ? [{ id: 'case-lessons', label: 'Lessons learned' }] : []),
  ];
  return (
    <Box className="v1-page v1-project-page">
      <a className="engineering-skip" href="#case-study-main">Skip to case study</a>
      <V1Nav />
      <main id="case-study-main">
      <div className="engineering-case-back"><Link to="/v1#v1-work">← All engineering work</Link></div>
      <Box component="header" className="v1-project-hero">
        <Box className="v1-project-hero-content">
          <Typography className="v1-eyebrow" component="p">
            Case Study
          </Typography>
          <Typography component="h1">{projectName}</Typography>
          <Typography className="v1-project-description" component="p">
            {description}
          </Typography>
          {badge && (
            <Box className="v1-project-badge">
              <Box component="img" src={badge} alt={`${projectName} logo or badge`} />
            </Box>
          )}
          <Box className="v1-project-meta">
            {role && (
              <Box>
                <Typography className="v1-label" component="span">
                  Role
                </Typography>
                <Typography component="p">{role}</Typography>
              </Box>
            )}
            {techStack && (
              <Box>
                <Typography className="v1-label" component="span">
                  Stack
                </Typography>
                <Typography component="p">{techStack}</Typography>
              </Box>
            )}
            {timeline && (
              <Box>
                <Typography className="v1-label" component="span">
                  Timeline
                </Typography>
                <Typography component="p">{timeline}</Typography>
              </Box>
            )}
          </Box>
          {links.length > 0 && (
            <Box className="v1-project-links">
              {links.map((link) => {
                const internal = link.href.startsWith('/') && !link.href.startsWith('//');
                return (
                  <Button
                    key={link.label}
                    {...(internal ? { to: link.href } : {
                      href: withDeploymentPath(link.href),
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                    className="v1-button ghost"
                    component={internal ? Link : 'a'}
                    disableElevation
                    disableRipple
                  >
                    {link.label}
                  </Button>
                );
              })}
            </Box>
          )}
        </Box>
        <Box className="v1-project-hero-media">
          {demoVideo ? (
            <DemoVideo src={demoVideo} title={`${projectName} demo`} />
          ) : (
            backgroundImage && (
              <Box component="img" src={backgroundImage} alt={projectData.imageAlt || projectName} />
            )
          )}
        </Box>
      </Box>

      <nav className="engineering-case-nav" aria-label="Case study sections">
        {sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
      </nav>
      <CaseStudySummary project={projectData} />
      <ProjectEvidence project={projectData} />

      <Box component="section" className="v1-project-section" id="case-approach">
        <Container className="v1-section-inner" disableGutters maxWidth={false}>
          <Typography component="h2">Engineering approach</Typography>
          {processImages.length > 0 && (
            <Box className="v1-project-gallery">
              {processImages.map((item) => (
                <Box className="v1-project-image" key={item.label}>
                  <Typography component="h3">{item.label}</Typography>
                  <Box component="img" src={item.src} alt={item.label} />
                </Box>
              ))}
            </Box>
          )}
          {devFlow?.headings && (
            <Box className="v1-project-devflow">
              {devFlow.headings.map((group) => (
                <Box className="v1-project-devflow-group" key={group.heading}>
                  <Typography component="h3">{group.heading}</Typography>
                  <Box className="v1-project-devflow-steps">
                    {Object.values(group.steps).map((step) => (
                      <Box className="v1-project-step" key={step.header}>
                        <Typography component="h4">{step.header}</Typography>
                        <Typography component="p">{step.text}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Container>
      </Box>

      {keyChallenges && (
        <Box component="section" className="v1-project-section" id="case-challenges">
          <Container className="v1-section-inner" disableGutters maxWidth={false}>
            <Typography component="h2">Key Challenges</Typography>
            <Box className="v1-project-challenges">
              {keyChallenges.map((item) => (
                <Box className="v1-project-challenge" key={item.header}>
                  <Typography component="h3">{item.header}</Typography>
                  {item.challenge && (
                    <Typography component="p">{item.challenge}</Typography>
                  )}
                  {item.solution && (
                    <Typography component="p">{item.solution}</Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Container>
        </Box>
      )}

      {learnings && (
        <Box component="section" className="v1-project-section" id="case-lessons">
          <Container className="v1-section-inner" disableGutters maxWidth={false}>
            <Typography component="h2">Lessons learned</Typography>
            <Box className="v1-project-learnings">
              {learnings.map((item) => (
                <Box className="v1-project-learning" key={item.header || item.text}>
                  {item.header && <Typography component="h3">{item.header}</Typography>}
                  <Typography component="p">{item.text}</Typography>
                </Box>
              ))}
            </Box>
            {notes && (
              <Box className="v1-project-notes">
                <Typography className="v1-label" component="span">
                  Notes
                </Typography>
                <ul>
                  {notes.map((note) => (
                    <li key={note.text}>{note.text}</li>
                  ))}
                </ul>
              </Box>
            )}
          </Container>
        </Box>
      )}
      </main>
    </Box>
  );
};

export default V1ProjectPage;
