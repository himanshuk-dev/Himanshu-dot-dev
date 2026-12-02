import studio from "../../static/projects/ctxsplice-studio.jpg";
import mark from "../../static/projects/ctxsplice-mark.svg";

// Claims checked against the public README, architecture guide, pyproject.toml,
// and release-readiness review on 2026-12-01. Screenshot and mark are upstream assets.
const CtxSpliceData = {
  projectName: "CtxSplice",
  tagline: "Your AI conversations. Your data. Your control.",
  backgroundColor: "#e5eeea",
  backgroundImage: studio,
  imageAlt: "CtxSplice Migration Studio showing archive selection, privacy controls and the conversation workspace",
  badge: mark,
  description: "A privacy-first, local-first developer tool for turning ChatGPT exports into portable Markdown and canonical JSON, or selectively migrating supported conversations and mapped projects to self-hosted Open WebUI.",
  github: "https://github.com/himanshuk-dev/ctxsplice",
  liveLink: "https://ctxsplice.himanshu.dev",
  liveLinkLabel: "Explore Project",
  githubLabel: "View Source Code",
  role: "Creator, Software Engineer and Architect",
  techStack: "Python 3.11+, JavaScript, HTML/CSS, REST APIs, JSON, pytest, Open WebUI",
  timeline: "Active development · Pre-alpha · MIT",
  categories: ["Open Source", "AI Infrastructure", "Developer Tools", "Data Portability"],
  technologies: ["Python CLI", "Standard-library HTTP server", "Vanilla JavaScript", "Canonical JSON", "REST APIs", "pytest", "GitHub Pages"],
  pipeline: ["ChatGPT ZIP / JSON", "Ingestion & parsing", "Canonical conversation graph", "Privacy & selection", "Export / migration adapter", "Open WebUI v0.13.4", "Integrity verification"],
  metrics: [{ value: "252", label: "Selected conversations migrated & verified" }, { value: "15", label: "Mapped destination project folders" }, { value: "0", label: "Missing or duplicate migration markers in the audit" }],
  devFlow: { headings: [{ heading: "From a personal migration to an open-source tool", steps: {
    problem: { header: "The problem", text: "While building my self-hosted AI infrastructure, I needed to move my ChatGPT history into Open WebUI without losing supported conversation branches or project organization. Raw exports alone did not provide selection, privacy processing or a reliable integrity check." },
    solution: { header: "The engineering solution", text: "I built a Python CLI and local browser Migration Studio around a canonical conversation graph. A shared pipeline normalizes exports, deduplicates records, applies explicit project mappings and privacy rules, then renders portable files or a reviewed migration plan." },
    boundaries: { header: "Independent responsibilities", text: "Source adapters handle ingestion; dataclass models represent graphs and provenance; privacy processing filters content; Studio handles user interaction; destination adapters serialize outputs. A separate migration engine manages checkpoints, recovery, readback verification and reporting." },
    extensibility: { header: "A foundation for more platforms", text: "Canonical parent links and an active-branch pointer keep source parsing independent of destination formats. Additional adapters can target the same model, but future integrations require their own contracts and tests; they are not implemented compatibility claims." }
  }}]},
  keyChallenges: [
    { header: "Branching conversation graphs", solution: "Preserve accepted parent links, structural nodes and alternative replies, with graph validation instead of flattening every conversation into one transcript." },
    { header: "Incomplete project metadata", solution: "Handle export inconsistencies through explicit project maps, mapping source identifiers to destination folders and requiring a choice when folder names conflict." },
    { header: "Privacy during processing", solution: "Keep offline processing local, exclude selected conversations or projects, and redact matching text before export. Connected migration sends only selected processed data to the approved destination." },
    { header: "Recovery without blind retries", solution: "Persist migration state and destination IDs in private atomic checkpoints. Reconcile uncertain imports with migration markers and verify tracked records before resuming." },
    { header: "Verify data, not just API responses", solution: "Read destination records back to check supported fields, graph links and folder membership. An independent read-only audit checks graphs, folders and duplicate markers." },
    { header: "Version-specific APIs", solution: "Scope the connector to Open WebUI v0.13.4 and test its contract with synthetic fixtures. Reject other versions instead of assuming universal compatibility." }
  ],
  learnings: [{ header: "Make preservation limits explicit", text: "A successful HTTP response is only the beginning of migration verification. Readback checks and independent audits expose destination transformations and keep recovery decisions tied to evidence." }],
  notes: [{ text: "Pre-alpha: broader export compatibility, connected target-container restart persistence and shared-folder behavior remain unverified. Attachments, project instructions, knowledge and memories are not migrated." }],
};
export default CtxSpliceData;
