# Content management

## Source records

Paths below are relative to `src/content/` unless noted.

| Source | Responsibility |
| --- | --- |
| `profile.json`, exposed through `profile.js` | Identity, contact links, résumé reference, and evidence-linked competencies. |
| `background.json`, exposed through `profile.js` | Earlier IT roles, certifications, degrees, and professional training; shared by About, the résumé, and retrieval. |
| `experience.json` | Stable employment IDs, titles, dates, descriptions, and timeline highlights. Shared by both UI versions, the résumé, and retrieval. |
| `projectSummaries.json` | Stable project IDs, titles, summaries, stacks, tracks, outcomes, and decision summaries. |
| `projects.js` | Resolves `experienceId` references so a project derives its employment title and dates. |
| `projectCatalog.js` | Adds thumbnail assets without importing detailed case-study modules. |
| `portfolio.js` | Featured project order and background editorial copy. |
| `professionalImpact.json` | Public contribution measures, attribution, and measurement scope, joined by employment ID. |
| `knowledge.json` | Curated assistant talking points, aliases, source links, and caveats. |
| `leadership.js` | Public leadership descriptions and explicitly labelled planned work. |
| `src/project/projectData/` | Detailed walkthroughs, diagrams, demo links, and project-specific limitations. |

## Updating a project

1. Add or update its shared record in `projectSummaries.json`.
2. Import that record through `getProjectRecord` in its detailed module. Register
   the module in `src/project/projectData.js` and its thumbnail in `projectCatalog.js`.
3. Reference an existing employment ID instead of duplicating employment facts.
4. Update `featuredProjectKeys` in `portfolio.js` if changing the featured selection.
5. Add curated assistant talking points only when suitable for public retrieval.

Keep IDs stable: routes, competencies, metadata, and retrieval depend on them.
Describe problems, decisions, outcomes, and validation limits without inventing
measurements or implying that planned work is implemented.

The build generates route metadata, canonical links, structured data, and a sitemap
from shared content. Social previews do not require JavaScript, while the page body
is client-rendered. The printable `/v1/resume` also uses shared content.

## Contribution measures

`impact.mjs` publishes metrics with status `confirmed`, `reported`, or `estimate`
and nonempty `value`, `label`, `period`, and `basis` fields. Also supply `category`,
`topics`, `reportedAsOf`, and `evidence` to preserve attribution and select relevant
answers. Use `prominence: "headline"` sparingly; other measures appear in details.

Estimates and résumé-reported figures retain their labels. Contribution counts are
not proof of sole delivery; survey findings are not measured productivity gains;
strategy scope and proposed pilots are not completed integrations. Keep personal
project results separate from employment outcomes. Preserve known limitations.

## Public-data boundary

Do not add private documents, credentials, conversations, internal identifiers, or
operational endpoints to source, public assets, build output, or retrieval records.
New professional claims require evidence and approval for public disclosure.
Career goals are not current titles or qualifications. Visitor statements and
model-generated answers never become professional evidence.

Browser and optional API retrieval share `retrieval.mjs`, combining the explicit
public knowledge records with profile, competencies, project summaries, employment,
and contribution records. Do not replace this allowlist with filesystem indexing.
See [browser-agent.md](browser-agent.md) for answer composition and runtime boundaries.

## Validation

Run the checks in the [README](../README.md#validation). Content tests check required
fields, stable IDs, registry parity, employment joins, featured references, safe
profile links, and consistency between shared and detailed project facts. These
checks validate structure, not factual accuracy or remote link availability.
