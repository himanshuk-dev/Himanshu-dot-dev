import NotFound from "../common/NotFound";
import React from "react";
import { useParams } from "react-router-dom";
import ProjectPage from "./projectPage";
import ProjectData from "./projectData";

const ProjectPageContainer = () => {
  const { projectKey } = useParams();
  const projectData = ProjectData[projectKey];

  if (!projectData) {
    return <NotFound withNavigation={false} />;
  }

  return <ProjectPage projectData={projectData} />;
};

export default ProjectPageContainer;
