# Release status — 2026-12-19

Branch: `portfolio-2027-redesign`. Prepared as a static release candidate; not published.

## Completed

- Engineering-focused homepage, current SSC title/dates, leadership and public
  initiative summaries, evidence-linked competencies and project filtering.
- Detailed existing case studies plus the browser-agent architecture case study.
- Shared profile, project summaries and retrieval records. Public-only knowledge.
- Read-only browser agent with optional WebLLM/Qwen, validated public tools,
  execution trace, evidence fallback and bounded recruiter requirement checks.
- Video playback exercised in Chrome; agent model planning/retrieval/generation
  and sources exercised in Chrome earlier in this implementation.
- Generated metadata for 14 public routes, canonical navigation, sitemap,
  structured profile/project data, valid image filenames and not-found recovery.
- Legacy pages remain accessible with noindex on client navigation.
- Public-link protocol checks, escaped feed content, skip links, focus styling,
  theme refinements and a usable offline/unsupported-device assistant path.
- Current static Render Blueprint, response headers, cache rules and report-only CSP.
- CI checks, artifact validation and a documented dependency review.

## Verified for this candidate

26 frontend/content tests, 14 backend tests and one metadata-generation test pass.
The CI-mode production build passes. Generated artifacts have no source maps or
.env files, and their referenced static assets exist. An earlier pushed retrieval
commit also completed GitHub Actions successfully. Final workflow status should be
checked for the latest pushed SHA.

`npm run audit:browser` found no advisory matches in its tracked browser-runtime
closure after updating React Router. The full dependency tree still has 66 reported
advisories, including one critical legacy-tooling advisory. See dependency-review.md
for scope and limits. Static publication does not require exposing this tooling.

## Remaining review gates

Final review of the current production build at desktop and mobile sizes is blocked
by tool connectivity: Chrome DevTools timed out establishing its connection twice,
and native Chrome access failed to start its pipe. This is not a missing user
permission or an application error. Prior browser checks do not substitute for a
final review after the dependency updates. No Lighthouse, Core Web Vitals or WCAG
conformance result is claimed for this candidate.

Once browser control reconnects, review homepage, both themes, navigation, case
studies, video playback, résumé modal and external résumé access, assistant model
loading/cancel/unload, evidence-only mode, recruiter output, keyboard access and
report-only CSP messages. Also inspect the actual hosting response headers in staging.
Model downloads and generative outputs remain explicitly experimental and optional;
recognized recruiter terms are bounded rather than an exhaustive job analysis.

Public deployment still requires the owner's approval. No deployment, merge or PR
creation has been performed. See deployment.md for the prepared deployment steps.
