import star from "../static/icons/star.png";
import coder from "../static/icons/coder.png";
import coder1 from "../static/icons/coder1.png";
// import screen from "../static/icons/screen.png";
import codeReview from "../static/icons/codeReview.png";
import assessment from "../static/icons/assessment.png";
import essential from "../static/icons/essential.png";
import start from "../static/icons/start.png";
import experience from "../content/experience.json";
import { SITE_BASE_PATH, withDeploymentPath } from "../common/siteMeta";

const historicalTimeline = [
  {
    image: coder,
    color: "#070B0D",
  },
  {
    date: "October 2023",
    event:
      "Completed the 1-year Software Engineering (Full Stack) program at Springboard, transitioning fully into software engineering. Built multiple full-stack applications with React on the frontend and Node-based APIs on the backend, and participated in code reviews.",
    color: "#EEF5E0",
    icon: star,
  },

  {
    date: "Sept 2023 - Oct 2023",
    event:
      " Won Springboard Hackathon where I worked in a team to work on a original idea to build AI-powered platform aiming to boost empathy and emotional intelligence in remote workplace environments, which got selected out of hundreds of ideas. ",
    color: "#F9EFE3",
    projectLink: withDeploymentPath(`${SITE_BASE_PATH}/projects/pathos`),
    linkText: "Checkout Project: Pathos",
  },
  {
    image: coder1,
    color: "#070B0D",
  },

  // {
  //   image: screen,
  //   color: "#070B0D",
  // },
  {
    date: "July 2023 - August 2023",
    event:
      "Built Full Stack app: Remplr, Meal planner platform to help nutritionists serve their clients efficiently using React for Frontend and node-based API for backend. Went into planning achitecture and database schema design to better plan the project.",
    color: "#E8E5CF",
    projectLink: withDeploymentPath(`${SITE_BASE_PATH}/projects/remplr`),
    linkText: "Checkout Project:Remplr 2.0",
  },

  {
    color: "#070B0D",
    image: codeReview,
  },
  {
    event:
      "Expanded my portfolio with a series of cumulative projects, each utilizing a diverse range of technology stacks. Throughout this process, I sought feedback from on-demand mentors to refine my skills and enhance the quality of my code through comprehensive code reviews.",
    color: "#F8FFF2",
  },

  {
    date: "April 2023 - May 2023",
    event:
      "Built database-driven application leveraging a Python framework, Flask, and integrated a PostgreSQL database. The development process involved formulating project proposals, meticulously planning data sourcing and API selection, developing user flows, and thoroughly documenting the project.",
    color: "#F9EFE3",
    projectLink: withDeploymentPath(`${SITE_BASE_PATH}/projects/remplr-veg`),
    linkText: "Checkout Project: Remplr 1.0",
  },
  {
    event:
      "Actively engaged in multiple code review sessions, which significantly enhanced my grasp of system design. This exposure empowered me to refine my code planning and execution methodologies for diverse software development projects.",
    color: "#E8E5CF",
  },
  {
    date: "November 2022",
    event:
      "Started the 1-year Full Stack Software Engineering program at Springboard. The journey commenced with a thorough review of developer fundamentals, focusing on object-oriented programming.",
    color: "#F8FFF2",
  },
  {
    image: assessment,
    color: "#070B0D",
  },

  {
    date: "September 2022",
    event:
      "With a growing foundation from self-learning and online courses, I decided to transition into software engineering. I researched Springboard, connected with alumni, and prepared for the Full Stack program.",
    color: "#F9EFE3",
  },

  {
    color: "#070B0D",
    image: essential,
  },
  {
    date: "January 2022 - July 2022",
    event:
      "Built various projects based on JavaScript, including a multipage portfolio website, a landing page, and several mini-projects, to refine my frontend skills and deepen my understanding of JavaScript.",
    color: "#E8E5CF",
  },
  {
    date: "November 2021",
    event:
      "Successfully completed the Front-End Web Development program on LinkedIn Learning where I gained essential experience in HTML, CSS, and JavaScript along with foundations of web development, responsive design, and user experience.",
    color: "#F8FFF2",
  },
  {
    color: "#070B0D",
    image: start,
  },
  {
    date: "August 2021",
    event:
      "Over the years (2016-2022), I worked on buidling front-end using WordPress and designed a user friendly food showcase website bringing 10% more visitors and 15% more page views each month. This experience made me really interested in web development.",
    color: "#F9EFE3",
  },
];

// The archived layout uses the same employment facts as v1 and the résumé.
const TimelineData = [
  ...experience.slice(0, 5).map((role, index) => ({
    date: role.date,
    event: `${role.role} · ${role.company}. ${role.description}`,
    color: ['#F0F8F8', '#F0F8F8', '#E8F0FE', '#F9EFE3', '#F9E2DC'][index],
    ...(role.id === 'beyondsnack' ? {
      projectLink: withDeploymentPath(`${SITE_BASE_PATH}/projects/beyondsnack`),
      linkText: 'Explore Beyond Snack',
    } : {}),
  })),
  ...historicalTimeline,
];

export default TimelineData;
