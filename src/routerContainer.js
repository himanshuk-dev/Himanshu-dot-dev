import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import SiteMetadata from './common/SiteMetadata';
import BackToTop from './common/BackToTop';
import { scrollToPageTop } from './common/scrollToTop';
import NotFound from './common/NotFound';
import { deploymentBase } from './common/siteMeta';
import V1Page from './v1/V1Page';
import TorchCursor from './v1/TorchCursor';
import './v1/v1.css';
import './v1/engineering.css';

const LegacyRoutes = lazy(() => import('./legacy/LegacyRoutes'));
const ResumePage = lazy(() => import('./v1/ResumePage'));
const AssistantPage = lazy(() => import('./assistant/AssistantPage'));
const ProjectPage = lazy(() => import('./v1/V1ProjectPageContainer'));

function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash === '#page-top') {
      scrollToPageTop();
      return;
    }
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    // A lazy route may commit after navigation. Observe until its anchor exists.
    const scroll = () => {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView?.({ behavior: 'instant', block: 'start' });
      return Boolean(target);
    };
    if (scroll()) return;
    const observer = new MutationObserver(() => { if (scroll()) observer.disconnect(); });
    observer.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash, key]);
  return null;
}

function RouteShell() {
  const { pathname } = useLocation();
  const legacy = /^\/v0(?:\/|$)/.test(pathname);
  return (
    <>
      <BackToTop />
      <SiteMetadata />
      <RouteScroll />
      {!legacy && <TorchCursor />}
      <Suspense fallback={<main className="route-loading" role="status">Loading portfolio page…</main>}>
        <Routes>
          <Route path="/" element={<Navigate to="/v1" replace />} />
          <Route path="/v0/*" element={<LegacyRoutes />} />
          <Route path="/v1" element={<V1Page />} />
          <Route path="/v1/resume" element={<ResumePage />} />
          <Route path="/v1/assistant" element={<AssistantPage />} />
          <Route path="/v1/projects/:projectKey" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function RouteContainer() {
  return <BrowserRouter basename={deploymentBase || '/'}><RouteShell /></BrowserRouter>;
}
