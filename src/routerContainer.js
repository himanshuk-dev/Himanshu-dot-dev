import ResumePage from "./v1/ResumePage";
import TorchCursor from "./v1/TorchCursor";
import SiteMetadata from "./common/SiteMetadata";
import NotFound from "./common/NotFound";
import AssistantPage from "./assistant/AssistantPage";
import React, { useRef, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router";
import Home from "./homepage/home";
import Navbar from "./common/navBar";
import ProjectPageContainer from "./project/projectPageContainer";
import AboutPage from "./About/about";
import Blog from "./Blog/blog";
import Services from "./services/Services";
// import Maintenance from "./Maintenance/maintenance";
import Footer from "./common/footer";
import Work from "./homepage/work";
import Resume from "./common/Resume";
import FrontEndResume from "./common/FrontEndResume";
import BackEndResume from "./common/BackEndResume";
import { SITE_BASE_PATH, SITE_V1_BASE_PATH, deploymentBase } from "./common/siteMeta";
import V1Page from "./v1/V1Page";
import V1ProjectPageContainer from "./v1/V1ProjectPageContainer";

const RouteShell = ({ footerRef, handleContactClick }) => {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView?.({ behavior: "auto", block: "start" });
  }, [location.pathname, location.hash]);
  const isV1 = !location.pathname.startsWith(SITE_BASE_PATH);

  return (
    <>
      <SiteMetadata />
      {isV1 && <TorchCursor />}
      {!isV1 && <Navbar handleContactClick={handleContactClick} />}
      <Routes>
        <Route path="/" element={<Navigate to={SITE_V1_BASE_PATH} replace />} />
        <Route path={SITE_BASE_PATH} element={<Home footerRef={footerRef} />} />

        <Route path={`${SITE_BASE_PATH}/about`} element={<AboutPage />} />
        <Route path={`${SITE_BASE_PATH}/projects`} element={<Work />} />
        <Route path={`${SITE_BASE_PATH}/services`} element={<Services />} />
        <Route path={`${SITE_BASE_PATH}/blog`} element={<Blog username="himanshu-dev" />} />
        {/* <Route path="/blog" element={<Maintenance />} /> */}
        <Route
          path={`${SITE_BASE_PATH}/projects/:projectKey`}
          element={<ProjectPageContainer />}
        />
        <Route path={`${SITE_BASE_PATH}/resume/full-stack`} element={<Resume />} />
        <Route path={`${SITE_BASE_PATH}/resume/front-end`} element={<FrontEndResume />} />
        <Route path={`${SITE_BASE_PATH}/resume/back-end`} element={<BackEndResume />} />
        <Route path="/v1/resume" element={<ResumePage />} />
        <Route path="/v1/assistant" element={<AssistantPage />} />
        <Route path={SITE_V1_BASE_PATH} element={<V1Page />} />
        <Route
          path={`${SITE_V1_BASE_PATH}/projects/:projectKey`}
          element={<V1ProjectPageContainer />}
        />
        <Route path="*" element={<NotFound withNavigation={isV1} />} />
      </Routes>
      {!isV1 && <Footer footerRef={footerRef} />}
    </>
  );
};

const RouteContainer = () => {
  const footerRef = useRef(null);

  const handleContactClick = () => {
    footerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Router basename={deploymentBase || "/"}>
      <RouteShell
        footerRef={footerRef}
        handleContactClick={handleContactClick}
      />
    </Router>
  );
};

export default RouteContainer;
