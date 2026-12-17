import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Restore shared metadata when navigating away from a project case study.
const ProjectMetadata = ({ project }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!project.pipeline && !project.enableMetadata) return undefined;
    const title = document.title;
    const undo = [];
    const set = (selector, attribute, value) => {
      const element = document.querySelector(selector);
      if (!element) return;
      const previous = element.getAttribute(attribute);
      element.setAttribute(attribute, value);
      undo.push(() => previous === null ? element.removeAttribute(attribute) : element.setAttribute(attribute, previous));
    };
    const projectTitle = `${project.projectName} | Engineering Case Study | Himanshu Kumar`;
    const url = `https://himanshu.dev${pathname}`;
    const image = new URL(project.backgroundImage, window.location.origin).href;
    document.title = projectTitle;
    set('meta[name="description"]', 'content', project.description);
    ['og:title', 'twitter:title'].forEach(key => set(`meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`, 'content', projectTitle));
    ['og:description', 'twitter:description'].forEach(key => set(`meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`, 'content', project.description));
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:image"]', 'content', image);
    set('meta[name="twitter:image"]', 'content', image);
    set('link[rel="canonical"]', 'href', url);
    return () => { document.title = title; undo.forEach(restore => restore()); };
  }, [project, pathname]);
  return null;
};
export default ProjectMetadata;
