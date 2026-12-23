import React, { lazy, Suspense, useRef } from 'react';
import { Routes, Route } from 'react-router';
import Navbar from '../common/navBar';
import Footer from '../common/footer';
import NotFound from '../common/NotFound';

const Home = lazy(() => import('../homepage/home'));
const Work = lazy(() => import('../homepage/work'));
const About = lazy(() => import('../About/about'));
const Services = lazy(() => import('../services/Services'));
const Blog = lazy(() => import('../Blog/blog'));
const Project = lazy(() => import('../project/projectPageContainer'));
const Resume = lazy(() => import('../common/Resume'));
const FrontEndResume = lazy(() => import('../common/FrontEndResume'));
const BackEndResume = lazy(() => import('../common/BackEndResume'));

export default function LegacyRoutes() {
  const footerRef = useRef(null);
  const contact = () => footerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <>
      <Navbar handleContactClick={contact} />
      <Suspense fallback={<main className="route-loading" role="status">Loading archived page…</main>}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Work />} />
          <Route path="projects/:projectKey" element={<Project />} />
          <Route path="services" element={<Services />} />
          <Route path="blog" element={<Blog username="himanshu-dev" />} />
          <Route path="resume/full-stack" element={<Resume />} />
          <Route path="resume/front-end" element={<FrontEndResume />} />
          <Route path="resume/back-end" element={<BackEndResume />} />
          <Route path="*" element={<NotFound withNavigation={false} />} />
        </Routes>
      </Suspense>
      <Footer footerRef={footerRef} />
    </>
  );
}
