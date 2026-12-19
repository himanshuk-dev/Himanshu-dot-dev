import LeadershipSection from "./sections/LeadershipSection";
import { profile } from "../content/profile";
import { featuredProjectKeys, storyBeats, storyTldr, credibilityStats, featuredCaseStudyMeta, timelineHighlights } from "../content/portfolio";
import React, { useState } from "react";
import profileImage from "../static/images/himanshu.jpg";
import Projects from "../homepage/projects";
import ProjectData from "../project/projectData";
import V1Nav from "./V1Nav";
import CompetenciesSection from "./sections/CompetenciesSection";
import ResumeModal from "./ResumeModal";
import HeroSection from "./sections/HeroSection";
import StorySection from "./sections/StorySection";
import CredibilitySection from "./sections/CredibilitySection";
import WorkSection from "./sections/WorkSection";

import ContactSection from "./sections/ContactSection";
import "./v1.css";
import "./engineering.css";
import { Box } from "@mui/material";

const V1Page = () => {

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isResumeLoading, setIsResumeLoading] = useState(false);
  const resumeUrl = profile.resume.url;
  const resumePreviewUrl = profile.resume.preview;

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
  const handleResumeOpen = () => {
    setIsResumeOpen(true);
    setIsResumeLoading(true);
  };

  const handleResumeClose = () => {
    setIsResumeOpen(false);
  };

  return (
    <Box className="v1-page">
      <a className="engineering-skip" href="#portfolio-main">Skip to content</a>
      <V1Nav />
      <main id="portfolio-main">
      <HeroSection profileImage={profileImage} onResumeOpen={handleResumeOpen} />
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
      <ResumeModal
        isOpen={isResumeOpen}
        isLoading={isResumeLoading}
        resumeUrl={resumeUrl}
        previewUrl={resumePreviewUrl}
        onClose={handleResumeClose}
        onLoad={() => setIsResumeLoading(false)}
      />
    </Box>
  );
};

export default V1Page;
