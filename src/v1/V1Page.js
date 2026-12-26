import React from 'react';
import profileImage from '../static/images/himanshu.jpg';
import { featuredProjectKeys, storyBeats, storyTldr, timelineHighlights } from '../content/portfolio';
import { projectCatalog } from '../content/projectCatalog';
import V1Nav from './V1Nav';
import CompetenciesSection from './sections/CompetenciesSection';
import HeroSection from './sections/HeroSection';
import StorySection from './sections/StorySection';
import CredibilitySection from './sections/CredibilitySection';
import WorkSection from './sections/WorkSection';
import LeadershipSection from './sections/LeadershipSection';
import EarlierExperienceSection from './sections/EarlierExperienceSection';
import ContactSection from './sections/ContactSection';

const featuredProjects = featuredProjectKeys.map(id => projectCatalog.find(project => project.id === id));
const additionalProjects = projectCatalog.filter(project => !featuredProjectKeys.includes(project.id));

export default function V1Page() {
  return (
    <div className="v1-page">
      <a className="engineering-skip" href="#portfolio-main">Skip to content</a>
      <V1Nav />
      <main id="portfolio-main">
        <HeroSection profileImage={profileImage} />
        <WorkSection featuredProjects={featuredProjects} additionalProjects={additionalProjects} />
        <CompetenciesSection />
        <CredibilitySection timelineHighlights={timelineHighlights} />
        <EarlierExperienceSection />
        <LeadershipSection />
        <StorySection storyBeats={storyBeats} storyTldr={storyTldr} />
        <ContactSection />
      </main>
    </div>
  );
}
