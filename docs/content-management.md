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

No assistant knowledge index or provider integration exists yet. A future index must
use an explicit reviewed record allowlist, stable IDs, source links and review dates.
Never index all source files or private attachments. Recruiter Mode remains deferred.
