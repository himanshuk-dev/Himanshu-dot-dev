# Public content management

`src/content/profile.js` owns the homepage identity, contact links, résumé reference
and evidence-linked competencies. `src/content/portfolio.js` owns the editorial
homepage timeline, story and featured-project summaries. Existing detailed project
records remain in `src/project/projectData/` and are registered in `projectData.js`.
The legacy timeline still has separate historical copy and must be checked when
employment information changes.

Update the source record, then run `CI=true npm test -- --watchAll=false --runInBand`.
Content validation rejects missing fields, duplicate competency identities, unknown
project references and non-HTTPS external profile links. It verifies structure, not
truth, public-disclosure suitability or remote link availability.

Every competency should point to a documented project. Do not add proficiency
percentages. Proposed RAG, multi-agent or infrastructure capabilities must not be
presented as deployed work. HomeAI's limitations and the documented lossy migration
must remain visible. Remplr is not automatically evidence of RemplrAI.

## Publication boundary

Do not copy private reference documents into the repository, public directory, build
output, or retrieval index. Career strategy and seniority assessments are planning
material. Government initiatives require sanitized, owner-approved descriptions.
Current employment confirmed by the owner: Software Engineer, Shared Services
Canada, August 2025–Present. Other employment details and résumé currency still
need review. Existing public content is not automatically approved for AI retrieval.

The assistant uses an explicit record allowlist in `src/content/knowledge.json`,
plus shared profile and competency data. Project pages render these public summaries
from the same records. Keep stable IDs and public source links when updating entries.
Never index all source files or private attachments. Recruiter Mode is implemented as an MVP; see `ai-assistant.md` for limitations.

Project titles and overview descriptions are centralized in
`src/content/projectSummaries.json`. Detailed project modules spread their matching
record, so metadata generation and case-study rendering use the same text. Add new
projects to both the registry and this summary file.

The production build generates static page metadata, canonical links, structured
profile/project data, and a sitemap from shared content. These files support social
previews without executing JavaScript; the application body remains client-rendered.
`npm run test:build` verifies generated metadata for every registered summary.

Browser and optional API retrieval now share `src/content/retrieval.mjs`, using the
same profile, competencies, approved knowledge records and project summaries. The
fallback recognizes broad profile, skills and project-discovery questions without
requiring model inference. Add education or qualification claims only when supplied
by the owner; visitor statements never modify these records.

The primary résumé now lives at `/v1/resume` and renders shared profile, experience,
competency, leadership, project and education records. Visitors can print or save it
as PDF. The older hosted résumé is retained only by archived legacy routes; the
primary homepage no longer embeds that frontend-focused document. Degree names in
the education record were taken from that existing public résumé; no dates or new
qualifications were inferred.
