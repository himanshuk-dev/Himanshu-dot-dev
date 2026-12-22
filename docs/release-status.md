# Release status — 2026-12-21

PR [#14](https://github.com/himanshuk-dev/Himanshu-dot-dev/pull/14) extends the
previous Pages release with the completed design and assistant improvements. The
owner authorized review, merge to main and the existing deployment on merge.

## Changes

- Prominent AI entry points, connected experience timeline, scroll progress and
  expandable chapter evidence. Sticky layout and tablet navigation were reviewed.
- Warm torch pointer and portrait colour reveal, with opt-out, keyboard, touch,
  reduced-motion and print fallbacks.
- Conversational public-content answers, relevant contribution/impact talking points,
  bounded follow-up topics, public-only tools and optional WebLLM composition.
- Career goals separated from current titles and delivered capabilities.
- Shared professional-impact records drive both timeline and assistant. Contribution
  counts retain timeframe and scope. Owner-approved survey findings remain respondent
  feedback; earlier Iter Innovandi percentages remain résumé-reported, with missing
  measurement context stated. No private source documents or internal identities
  were indexed.

## Validation

56 frontend/content tests, 14 API tests and one metadata-generation test pass locally
(71 total), along with the repository-prefixed production build and artifact checks.
The generated output contains no .env files or source maps and all referenced assets
exist. PR checks must pass for the final head before merge; main then runs its own
verification and Pages deployment.

Isolated Chrome review exercised desktop/mobile layouts in both themes, five widths
from 320 to 1440px, torch/portrait behavior, keyboard fallback, timeline progression,
expanded metrics, conversational follow-ups, explicit topic changes, reset, public
scope requests and the approved figures. No overflow was found in sampled layouts.
Optional model instructions and evidence contracts were adapter-tested; no new live
model download was performed for this release. These checks are not a WCAG or Core
Web Vitals certification.

Dependency versions are unchanged. The last scoped browser-runtime advisory review
found no matches; 66 full-tree legacy-tooling advisories remain documented in
`dependency-review.md`. This is not a claim of zero security risk.

## Deployment

Merge to main triggers `.github/workflows/pages.yml`, which tests and builds before
publishing static assets to GitHub Pages. Verify the final deployment run and live
HTTPS pages. The default URL is https://himanshuk-dev.github.io/Himanshu-dot-dev/.
`himanshu.dev` still points to Render; DNS cutover has not been performed. Pages does
not apply the Render-specific response headers or run the preserved optional Node
API. WebLLM remains opt-in and experimental, with the no-download mode available.
