# Release status — 2026-12-21

Release PR: [#13](https://github.com/himanshuk-dev/Himanshu-dot-dev/pull/13).
Owner authorized PR review, merge to main and deployment on 2026-12-21.

## Completed

- Engineering-focused homepage, SSC role dated August 2025–Present, leadership,
  competencies linked to evidence, project filtering and detailed case studies.
- Six professional discovery questions, keyboard focus on question selection,
  optional browser model controls and bounded recruiter evidence checks.
- Read-only portfolio agent: validated public tools, actual execution trace,
  evidence-search fallback and optional WebLLM/Qwen in a worker. No paid API
  is required by the public UI.
- Shared profile, project summaries and public-only retrieval records.
- Printable `/v1/resume` generated from shared content replaces the outdated
  hosted résumé as the primary résumé link.
- Responsive navigation, accessible project links, theme and video controls.
- Metadata for 15 public routes, sitemap, structured data, not-found recovery,
  escaped feed content and protocol checks on public links.
- Static Render Blueprint, prepared response headers, cache rules and report-only
  CSP; CI checks and generated-artifact validation.

## Verification

31 frontend/content tests, 14 backend tests and one metadata-generation test pass.
The CI-mode production build passes. Artifact checks found no source maps or .env
files and no missing referenced static assets. GitHub Actions passed for résumé
commit `910103c` (run 50601949043).

Browser control reconnected. Homepage, assistant, Remplr case study and printable
résumé snapshot audits reported zero failed checks and scores of 100 for
accessibility, best practices, SEO and agentic browsing. Desktop and 390px mobile
layouts were reviewed, including navigation, theme controls and horizontal overflow.
These are sampled automated checks, not a WCAG conformance certification or a
performance/Core Web Vitals measurement. The résumé desktop rendering was visually
reviewed. Video playback and optional model planning/retrieval/generation were
exercised in Chrome during this implementation. The current production assistant
also passed its snapshot audit.

`npm run audit:browser` found no advisory matches in the tracked browser-runtime
closure. The full dependency tree still has 66 reported advisories, including one
critical legacy-tooling advisory. See [dependency review](dependency-review.md) for
scope and limits; this remains maintenance work rather than a claim of zero risk.

## Publication steps and limits

GitHub Pages is enabled with the GitHub Actions publishing source. The deployment
workflow tests main before publishing; its run and the public HTTPS URL must be
verified after merge. Repository-subpath links passed isolated headless Chrome
rendering checks. Follow [deployment steps](deployment.md), then verify actual hosting
behavior. Render-specific headers and report-only CSP are not applied by Pages.
The custom domain still points to Render; changing its DNS is a separate cutover.
The local static preview cannot verify hosting behavior. Static route bodies remain client rendered.

Optional model downloads and generative answers remain experimental and depend on
WebGPU/device capacity. Evidence search works without the download. Recruiter
checks cover recognized terms and do not represent exhaustive job analysis or a
hiring decision. Legacy pages retain their existing hosted résumé links.
