import NotFound from "../common/NotFound";
import React from "react";
import { useParams } from "react-router";
import ProjectPage from "./projectPage";
import ProjectData from "./projectData";

const ProjectPageContainer = () => {
  const { projectKey } = useParams();
  const projectData = Object.prototype.hasOwnProperty.call(ProjectData, projectKey) ? ProjectData[projectKey] : null;

  if (!projectData) {
    return <NotFound withNavigation={false} />;
  }

  return <ProjectPage projectData={projectData} />;
};

export default ProjectPageContainer;
