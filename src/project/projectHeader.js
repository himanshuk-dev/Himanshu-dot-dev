import DemoVideo from "./DemoVideo";
import "../static/styles/project/projectHeader.css";
import Links from "./links";
import Title from "../common/title";

const ProjectHeader = ({
  projectName,
  backgroundColor,
  description,
  demoVideo,
  role,
  techStack,
  timeline,
  liveLink,
  github,
  API,
  handleButtonClick,
  badge,
}) => {
  return (
    <div
      className="ProjectHeader-container"
      style={{ backgroundColor: backgroundColor }}
    >
      <Title />
      <div className="ProjectHeader">
        <h1>{projectName}</h1>
        <div className="ProjectHeader-items">
          <div className="ProjectHeader-items-text">
            <p>{description}</p>
            {badge && (
              <img className="ProjectHeader-badge" src={badge} alt="badge" />
            )}
            <div className="ProjectHeader-info">
              <div>
                <h4>Roles</h4>
                <p>{role}</p>
              </div>
              <div>
                <h4>Technologies</h4>
                <p>{techStack}</p>
              </div>
              <div>
                <h4>Timeline</h4>
                <p>{timeline}</p>
              </div>
            </div>
          </div>
          <div className="ProjectHeader-items-demo">
            {demoVideo && (
              <DemoVideo src={demoVideo} title={`${projectName} demo`} />
            )}
            <Links github={github} liveLink={liveLink} API={API} />
          </div>
        </div>
        <div className="button-container">
          <button className="Home-button" onClick={handleButtonClick}>
            Find more...
            <span className="arrow"></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;
