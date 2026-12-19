import React, { useState } from "react";
import { projectTracks } from "../../content/portfolio";
import { Link } from "react-router-dom";
import { withV1BasePath } from "../../common/siteMeta";
import { Box, Card, Container, Typography } from "@mui/material";

const WorkSection = ({ featuredProjects }) => {
  const [track, setTrack] = useState("All work");
  const tracks = ["All work", "Full-stack", "Applied AI", "Infrastructure", "Developer tools"];
  const visible = featuredProjects.filter(project => track === "All work" || projectTracks[project.linkData]?.includes(track));
  return (
    <Box component="section" className="v1-section v1-work v1-reveal" id="v1-work">
      <Container className="v1-section-inner" disableGutters maxWidth={false}>
        <Typography component="h2">Selected engineering work</Typography>
        <Typography className="v1-section-lead" component="p">
          Explore the problems, architecture and trade-offs behind the work.
        </Typography>
        <div className="engineering-filters" role="group" aria-label="Filter projects by engineering area">
          {tracks.map(item => <button type="button" key={item} aria-pressed={track === item} onClick={() => setTrack(item)}>{item}</button>)}
        </div>
        <p className="engineering-results" role="status">{visible.length} case {visible.length === 1 ? 'study' : 'studies'}</p>
        <Box className="v1-work-grid">
          {visible.map((project) => (
            <Card
              key={project.title}
              className="v1-work-card v1-reveal"
              component={Link}
              to={withV1BasePath(`/projects/${project.linkData}`)}
              aria-label={`View ${project.title} project details`}
              elevation={0}
            >
              <Box className="v1-work-copy">
                <Box className="v1-work-header">
                  <Box className="v1-work-thumb">
                    <Box component="img" loading="lazy" src={project.image} alt={project.imageAlt || project.title} />
                    <Typography component="h3">{project.title}</Typography>
                  </Box>
                </Box>
                <Typography component="p">{project.description}</Typography>
                <Box className="v1-work-meta">
                  {project.role && (
                    <Box>
                      <Typography className="v1-label" component="span">
                        Role
                      </Typography>
                      <Typography component="p">{project.role}</Typography>
                    </Box>
                  )}
                  {project.techStack && (
                    <Box>
                      <Typography className="v1-label" component="span">
                        Stack
                      </Typography>
                      <Typography component="p">{project.techStack}</Typography>
                    </Box>
                  )}
                  {project.impact.length > 0 && (
                    <Box>
                      <Typography className="v1-label" component="span">
                        Impact
                      </Typography>
                      <ul>
                        {project.impact.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </Box>
                  )}
                </Box>
              </Box>
              <Typography className="v1-card-cta" component="span">
                {project.ctaLabel || "Click to view project details"} →
              </Typography>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default WorkSection;
