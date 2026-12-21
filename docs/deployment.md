# Static deployment guide

The active portfolio and browser agent require static hosting and HTTPS. They do not
require the optional Node API, an OpenAI key, or a paid inference provider.

## GitHub Pages

The Pages workflow builds and tests `main`, uploads only generated static assets,
and deploys through the `github-pages` environment using short-lived OIDC access.
Configure repository Settings → Pages → Source as GitHub Actions. The workflow uses
`configure-pages` base_path so assets, router links and ordinary evidence/resume
anchors work both at `/Himanshu-dot-dev/` and at a custom domain root.

Generated directory indexes support direct visits to public and retained legacy
routes. `404.html` provides client-side recovery for unknown paths with an HTTP 404;
it does not turn unknown routes into a successful response. `.nojekyll` preserves
static output. The custom-domain canonical URLs remain `https://himanshu.dev`.

`himanshu.dev` currently points to Render. Verify the Pages URL first, then configure
the custom domain and update its DNS before enforcing HTTPS. DNS migration requires
access to the domain's DNS provider. Pages does not apply the Render headers below
or run the optional Node server. Do not configure a custom domain before DNS cutover
is ready: the default Pages URL redirects to the configured domain.

## Prepared Render configuration

`render.yaml` defines one static service using the current Blueprint format:

- Build: `npm ci && npm run build`, using Node 22+.
- Publish: `build`.
- SPA fallback: rewrite unknown paths to `/index.html`.
- Public project and assistant routes also have generated metadata HTML files.
- Hashed static assets receive immutable cache headers.
- Nosniff, strict-origin referrers, frame protection and restricted device permissions
  are configured. CSP is report-only until browser/header compatibility is reviewed.

No hosting resources or account settings have been changed. Applying this Blueprint
or publishing the branch is a separate, owner-approved deployment action. Check the
existing service name and production branch before applying it to an existing site.
Never put keys in REACT_APP_ variables or upload `.env`, source directories or private
reference documents. Publish only the generated `build` directory.

## Model delivery

Visitors must opt into downloading WebLLM/Qwen assets. Model and runtime files come
from the dependency's configured remote hosts and may be cached by the browser.
WebGPU, sufficient GPU memory and a compatible browser are required. Keep the
public-evidence fallback available for every visitor. Test loading, cancel, unload,
reset and unsupported-device behaviour after deployment. Serve over HTTPS so WebGPU
can operate. The initial portfolio bundle does not load the inference runtime.

## Release checks

```sh
npm ci
npm run test:build
npm run test:api
CI=true npm test -- --watchAll=false --runInBand
CI=true BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run build
npm run audit:browser
```

Review homepage, project pages, assistant, legacy routes and résumé access at mobile
and desktop widths in both themes. Confirm videos play, keyboard focus is visible,
modal focus returns, source links work, and unknown routes provide recovery. Inspect
social previews, sitemap and the deployed response headers. No WCAG conformance or
Core Web Vitals certification is claimed by the unit tests.

The current dependency report and limitations are in `dependency-review.md`. Do not
expose the CRA development server publicly. The verification workflow does not deploy. The Pages workflow deploys
trusted source after tests pass on main. A future tooling migration should address the remaining development-tree
advisories without npm's destructive forced replacement of react-scripts.

## Optional server provider

The preserved Node provider path is not used by the public browser UI. If enabled
in a future interface, configure same-origin `/api/chat` routing, a funded provider
project, server-only secrets, shared/edge abuse limits, spending controls and privacy
review. The server supports loopback by default, API_HOST/PORT overrides and
`GET /health`. See `ai-assistant.md` for its request and streaming contracts.

Official hosting references:
https://render.com/docs/blueprint-spec
https://render.com/docs/redirects-rewrites
