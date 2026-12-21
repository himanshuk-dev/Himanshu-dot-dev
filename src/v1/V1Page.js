import LeadershipSection from "./sections/LeadershipSection";
import { featuredProjectKeys, storyBeats, storyTldr, credibilityStats, featuredCaseStudyMeta, timelineHighlights } from "../content/portfolio";
import React from "react";
import profileImage from "../static/images/himanshu.jpg";
import Projects from "../homepage/projects";
import ProjectData from "../project/projectData";
import V1Nav from "./V1Nav";
import CompetenciesSection from "./sections/CompetenciesSection";
import HeroSection from "./sections/HeroSection";
import StorySection from "./sections/StorySection";
import CredibilitySection from "./sections/CredibilitySection";
import WorkSection from "./sections/WorkSection";

import ContactSection from "./sections/ContactSection";
import "./v1.css";
import "./engineering.css";
import { Box } from "@mui/material";

const V1Page = () => {

  const featuredProjects = Projects.filter((project) =>
    featuredProjectKeys.includes(project.linkData)
  ).map((project) => {
    const projectDetails = ProjectData[project.linkData];
    const meta = featuredCaseStudyMeta[project.linkData] || {};
    return {
      ...project,
      role: projectDetails?.role,
      techStack: projectDetails?.techStack,
      impact: meta.impact || [],
    };
  });
  return (
    <Box className="v1-page">
      <a className="engineering-skip" href="#portfolio-main">Skip to content</a>
      <V1Nav />
      <main id="portfolio-main">
      <HeroSection profileImage={profileImage} />
      <WorkSection featuredProjects={featuredProjects} />
      <CompetenciesSection />
      <CredibilitySection
        credibilityStats={credibilityStats}
        timelineHighlights={timelineHighlights}
      />
      <LeadershipSection />
      <StorySection storyBeats={storyBeats} storyTldr={storyTldr} />
      <ContactSection />
      </main>
    </Box>
  );
};

export default V1Page;
