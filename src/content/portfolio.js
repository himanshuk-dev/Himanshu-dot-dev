import experience from './experience.json';

// Existing public portfolio copy. Employment details still require owner review.
export const featuredProjectKeys = ['ctxsplice', 'beyondsnack', 'homeai'];
export const storyBeats = [
  "Vancouver-based software engineer with 3+ years of software engineering experience and approximately eight years in IT operations and support.",
  "Started self-learning in July 2021 and completed LinkedIn Learning in November 2021 to build web fundamentals.",
  "Completed the 1-year Full Stack Software Engineering program at Springboard to transition into software engineering.",
  "I turn ambiguous ideas into shippable products with strong UX and clear architecture, focused on reliability and collaboration.",
];

export const credibilityStats = [];

export const storyTldr = [
  "Software engineer",
  "Product-minded, impact-driven",
  "Applied AI & developer experience",
  "Springboard 1-year program",
];

export const featuredCaseStudyMeta = {
  homeai: {
    impact: [
      "Integrated local AI, smart home and notes across isolated Proxmox guests.",
      "Recovered and verified 252 selected chats across 15 folders, with one documented lossy conversation.",
    ],
  },
  ctxsplice: {
    impact: ["252 selected conversations migrated and verified across 15 folders.", "Local processing, branch preservation and independent integrity audits."],
  },
  beyondsnack: {
    impact: [
      "Launched full-stack e-commerce brand with Stripe checkout.",
      "Built admin tooling for order and fulfillment workflows.",
    ],
  },
  elitekitchenfinds: {
    impact: [
      "Built a curated kitchenware storefront.",
      "Optimized UX with responsive, accessible UI components.",
    ],
  },
  pathos: {
    impact: [
      "Award-winning AI empathy platform (Springboard Hackathon).",
      "Real-time suggestions to improve workplace communication.",
    ],
  },
  remplr: {
    impact: [
      "Built a meal planner for nutritionists with auth and planning flows.",
      "Designed data models for recipes, clients, and meal tracking.",
    ],
  },
  "remplr-veg": {
    impact: [
      "Shipped MVP focused on vegetarian meal planning workflows.",
      "Integrated Flask + PostgreSQL for a data-driven experience.",
    ],
  },
};


export const timelineHighlights = experience;

export const projectTracks = {
  "portfolio-ai": ["Applied AI", "Developer tools", "Full-stack"],
  homeai: ['Applied AI', 'Infrastructure'],
  ctxsplice: ['Developer tools', 'Applied AI'],
  beyondsnack: ['Full-stack'],
  elitekitchenfinds: ['Full-stack'],
  pathos: ['Applied AI', 'Full-stack'],
  remplr: ['Full-stack'],
  'remplr-veg': ['Full-stack'],
};
