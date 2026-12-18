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
