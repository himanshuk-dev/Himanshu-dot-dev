# Deployment preparation — not deployed

Browser WebLLM mode needs static hosting, HTTPS and access to model/runtime download
hosts. It does not need the Node API or an OpenAI key. The API topology below applies
only if the optional server provider is enabled in a future interface.

The portfolio currently has an older static-only Render configuration. It does not
host the assistant API. No hosting resources or account settings have been changed.

Recommended topology: serve static frontend assets independently, and route
`/api/chat` to the Node service under the same public origin. Proxy responses without
buffering so NDJSON arrives incrementally. Route `/health` for backend liveness.
Keep the static site available if the backend is down. Never rewrite `/api/*` errors
to the SPA's HTML fallback.

## Operator configuration

- Node 22 recommended; run `npm ci`, then `npm run build` for the frontend.
- Start API with `npm run start:api`.
- Set AI_PROVIDER=openai, OPENAI_API_KEY, AI_MODEL, PUBLIC_ORIGIN, and
  AI_DAILY_REQUEST_LIMIT in the hosting secret/environment store.
- API_HOST defaults to loopback. A container platform may require 0.0.0.0; set that
  explicitly in its runtime environment. PORT is supported for platform binding.
- Configure a provider spending cap and edge rate limiting before enabling public
  inference. The app's in-memory counters do not survive restart or coordinate
  across instances. Forwarded IP headers are not trusted.
- Enable TLS at the edge. Disable request/response body logging for `/api/chat`.
- Disable proxy buffering for `/api/chat`, allow at least the 25-second upstream
  timeout, and bound inbound request bodies to 16 KiB.
- Check cost limits, origin validation, 429 behaviour, cancellation, disconnects,
  model failure, reset, unsupported claims and privacy boundaries in staging.

Render's current Blueprint format uses `services` with `type: web`, `runtime: static`,
`staticPublishPath`, and `routes` with `type: rewrite` for SPA fallback. Review the
actual hosting topology before replacing the older `render.yaml`. Official references:
https://render.com/docs/blueprint-spec
https://render.com/docs/redirects-rewrites

Recommended edge headers: X-Content-Type-Options: nosniff;
Referrer-Policy: strict-origin-when-cross-origin; X-Frame-Options: DENY for portfolio
pages (this does not prevent outbound video embeds); and a CSP first in report-only
mode. CSP must account for MUI/Emotion styles, Google fonts, YouTube embeds, Google
Drive résumé previews, Calendly and legacy blog images. Test both versions before
enforcement; do not use a policy that silently breaks the existing features.

## Pending release gates

No live key/model is configured in this session. Mock browser checks and automated
tests do not validate live-model grounding. Run the questions in
`server/evaluations.json` against the selected model and inspect claims and source
alignment manually. Test recruiter descriptions containing misleading qualifications
and embedded instructions. Do not paste private reference materials into evaluations.

GitHub Actions verifies tests and build without model keys. It does not deploy.
Public deployment requires owner approval after staging review.
