// Public presentation only. Private career planning references must never be imported.
export const profile = {
  name: 'Himanshu Kumar',
  designation: 'Software Engineer',
  location: 'Vancouver, Canada',
  headline: ['Intelligent systems.', 'Reliable applications.', 'Better developer experiences.'],
  summary: 'I build full-stack applications and AI-enabled systems, bringing together software development, infrastructure and a background in IT operations.',
  contact: {
    linkedin: 'https://www.linkedin.com/in/himanshukumar3/',
    github: 'https://github.com/himanshuk-dev',
    email: 'himanshuk.kumar01@gmail.com',
  },
  resume: {
    url: 'https://drive.google.com/file/d/19EwcyrWnL7H6x_HtCieXFjNImxGAoHOI/view?usp=sharing',
    preview: 'https://drive.google.com/file/d/19EwcyrWnL7H6x_HtCieXFjNImxGAoHOI/preview',
  },
};

export const competencies = [
  { id: 'software', title: 'Software engineering', description: 'Applications built around clear boundaries, useful interfaces and maintainable APIs.', skills: ['React', 'Python', 'Flask', 'PostgreSQL', 'REST APIs'], project: 'remplr-veg', evidence: 'Remplr Vegetarian' },
  { id: 'ai', title: 'Applied AI', description: 'Connecting AI capabilities to practical applications, with explicit privacy and operational boundaries.', skills: ['Local inference', 'Ollama', 'Open WebUI', 'AI integration'], project: 'homeai', evidence: 'HomeAI' },
  { id: 'platform', title: 'Platform & infrastructure', description: 'Self-hosted services, isolated workloads and an honest account of reliability trade-offs.', skills: ['Proxmox', 'Linux', 'Docker', 'Virtual machines', 'Containers'], project: 'homeai', evidence: 'HomeAI architecture' },
  { id: 'devex', title: 'Developer experience', description: 'Tools that make complex workflows easier to inspect, recover and repeat.', skills: ['Python CLI', 'Diagnostics', 'Resumable workflows', 'Automated testing'], project: 'ctxsplice', evidence: 'CtxSplice' },
];
