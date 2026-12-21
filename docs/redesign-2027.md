# Portfolio redesign — first implementation

Branch: `portfolio-2027-redesign`.

The primary `/v1` experience now leads with software engineering positioning,
selected work, evidence-linked competencies, professional experience, background,
and contact. Legacy routes and existing case-study records remain available.

The shared visual layer is `src/v1/engineering.css`; the existing styling remains
underneath while the design is iterated. Typography, neutral surfaces, green accents,
rectangular cards and restrained motion replace the previous decorative presentation.
The new competencies section links to existing project evidence. No AI service or
new government claims have been introduced.

Validation: `CI=true npm test -- --watchAll=false --runInBand`;
`BUILD_PATH=/private/tmp/himanshu-portfolio-2027-build npm run build`.

Remaining work: browser review at mobile and desktop widths, contrast and keyboard
checks, consolidate superseded CSS, centralize approved professional content,
verify employment claims and resume currency, then implement the assistant as a
separate server-backed feature. The homepage must remain useful independently of it.
No deployment or publication is included in this iteration.

## Navigation and case-study refinement

Section navigation now uses actual route/hash links, including when returning from
case studies. Shared route handling scrolls to the requested section. Case studies
have a main landmark and skip link. Theme selection follows system preference when
no valid preference is saved, and remains usable if local storage is unavailable.
Unused intersection-observer reveal logic has been removed. Case-study surfaces
now follow the same restrained styling as the homepage.

Six deterministic tests pass. Browser review remains blocked because the computer
browser host is unavailable; no visual or WCAG conformance claim is made.

## Browser-reviewed layout fixes

Reviewed the homepage in Chrome at 390×844 (dark) and 1440×1000 (light).
Fixed mobile hero clipping and wrapping, mobile navigation, and inherited screenshot
overlays/positioned project titles. These are visual checks, not a full accessibility audit.
Existing homepage editorial content now lives in `src/content/portfolio.js`; project
records remain in their existing modules. This is an incremental extraction, not yet
a validated or approved assistant knowledge base. Six regression tests pass.

## Project discovery

Project filters now group the selected work by full-stack, applied AI, infrastructure
and developer tools. Buttons expose their selected state and announce result counts.
Case studies include a return link to selected work and no longer run tilt handlers.
Nine regression tests pass, including filtering and restoring the project selection.

## Demo playback and case-study reading

A shared click-to-load YouTube embed now serves both versions of project pages,
with a direct watch link. Remplr playback was exercised in Chrome: advancing time
and pause controls were observed. Project headings are sized to fit the hero.
Case studies now link to their available engineering, challenge and lesson sections.
Client-side metadata applies to every project. Social crawlers that do not execute
JavaScript still require a later static rendering solution. Ten tests pass.

## Assistant streaming and deployment preparation

Added provider SSE decoding, NDJSON client/server streaming, cancellation and failure
handling. Verified a streamed mock request through Chrome's development proxy.
Fourteen UI/content tests and twelve backend tests pass. CI now checks tests and
production builds without secrets. Production origin, edge controls and model
credentials must be configured by the operator; no live model calls or deployment
were performed. See `ai-assistant.md` and `deployment.md`.

## Browser-local agent implementation

The public assistant now runs local evidence search by default, with opt-in WebLLM
and Qwen3 1.7B in a worker. A live Chrome test completed model planning, validated
public search, local answer generation and source linking for CtxSplice. A recruiter
test exposed a model false negative; recognized requirement terms now use explicit
record mappings instead of model-generated fit labels. The activity trace reports
actual tool execution and fallbacks, not hidden reasoning or a claim verifier.

Added the experimental portfolio-agent case study. No paid API is called by this
interface. Model loading can be cancelled and workers unloaded. Production source
maps are disabled; inference bundles are lazy-loaded. Twenty UI/content tests and
fourteen backend tests pass. CI-mode build passed. Large model downloads, device
compatibility, incomplete requirement coverage and model hallucinations remain
explicit limitations. No public deployment occurred.
