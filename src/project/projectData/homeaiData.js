import showcase from "../../static/projects/homeai-showcase.png";

// Public case study based on the December 15, 2026 HomeAI evidence snapshot.
// The linked repository contains the showcase source, not the private runtime.
const HomeAIData = {
  projectName: "HomeAI",
  tagline: "Personal AI. Private by design. Built at home.",
  backgroundColor: "#e5eeea",
  backgroundImage: showcase,
  imageAlt: "HomeAI engineering showcase with its private-by-design introduction and conceptual infrastructure diagram",
  description: "An ongoing private, self-hosted household AI ecosystem combining local inference, persistent conversations, smart home integration and portable data. A dedicated engineering showcase documents the architecture, migration recovery, security boundaries and future roadmap.",
  liveLink: "https://homeai.himanshu.dev",
  liveLinkLabel: "Explore HomeAI Showcase",
  github: "https://github.com/himanshuk-dev/homeai",
  githubLabel: "Showcase Source",
  enableMetadata: true,
  role: "Creator, Software Engineer and System Architect",
  techStack: "Proxmox, Linux, Docker, Open WebUI, Ollama, Home Assistant, Joplin; React, CSS and SVG showcase",
  timeline: "August 2026 – Present · Ongoing personal project",
  devFlow: {
    headings: [{
      heading: "From a homelab to a private household ecosystem",
      steps: {
        foundation: {
          header: "Implemented — isolated infrastructure",
          text: "Repurposed a refurbished ThinkCentre as a Proxmox host. Home Assistant and Joplin run in VMs, while Open WebUI and disposable migration testing use separate containers. An existing Apple Silicon MacBook runs Ollama, separating application hosting from local inference.",
        },
        validation: {
          header: "Validated — useful household workflows",
          text: "Tested persistent conversations, model discovery and generation, browser/mobile access, and Siri control through HomeKit Bridge. Local inference requires the Mac to be awake with Ollama running; some smart-device integrations may still depend on vendor clouds.",
        },
        migration: {
          header: "Validated — migration and recovery with CtxSplice",
          text: "Built CtxSplice as a separate open-source data-portability tool. Recovered a partial migration and verified 252 selected conversations across 15 folders, including one documented lossy conversation. Independent auditing and an idempotent rerun reported no unresolved migration failures; this was not byte-exact preservation.",
        },
        showcase: {
          header: "Public showcase — a separate static website",
          text: "Designed and implemented a responsive, pitch-black React case study with eleven accessible SVG diagrams, progressive disclosure and static HTML metadata. GitHub Actions builds and checks the site before GitHub Pages publishes it. The public website has no connection to the private HomeAI runtime.",
        },
        next: {
          header: "In progress and planned — explicit evidence boundaries",
          text: "The December 15 evidence snapshot records private HTTPS proxy design as in progress, with deployment and TLS validation unconfirmed. Scoped retrieval, cross-chat memory, approved agents and NAS storage remain planned. HTTPS on the public showcase is separate from transport security inside the household system.",
        },
      },
    }],
  },
  keyChallenges: [
    {
      header: "Balancing cost, isolation and availability",
      solution: "Reused existing machines instead of purchasing a GPU server. Kept application guests isolated and inference separate, while making the Mac availability dependency explicit.",
    },
    {
      header: "Recovering a migration without blind retries",
      solution: "Investigated a readback mismatch caused by three NUL characters stripped by the destination. Preserved the canonical source, documented the loss, validated recovery on a disposable instance and reused existing destination folders.",
    },
    {
      header: "Restricting inference access",
      solution: "Used macOS PF to allow the production HomeAI source and loopback to Ollama while dropping other inbound clients. Tested allowed and denied paths; this is bounded evidence, not a claim of complete network or API security.",
    },
    {
      header: "Understanding backup failure domains",
      solution: "Established protected local baselines while recognizing that logically separate storage on one SSD does not protect against loss of that device. Independent copies and isolated restore validation remain necessary.",
    },
  ],
  learnings: [
    {
      header: "Verification must follow the data",
      text: "Successful API calls do not establish successful preservation. Readback checks, explicit transformation reports and independent audits make recovery decisions reviewable.",
    },
    {
      header: "Architecture includes its limitations",
      text: "Useful systems emerge from clear responsibility and trust boundaries. Distinguishing deployed services, tested behavior and future designs is as important as drawing the target architecture.",
    },
  ],
  notes: [{ text: "The public repository contains the engineering showcase only. It does not expose household conversations, operational endpoints or private infrastructure configuration. Capability claims reflect the December 15, 2026 evidence snapshot; the dedicated showcase contains all eleven diagrams and detailed limitations." }],
};

export default HomeAIData;
