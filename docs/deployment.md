# Deployment

The portfolio and browser assistant need static hosting and HTTPS. They do not
require the optional Node API, an API key, or a paid inference provider.

## GitHub Pages

`.github/workflows/pages.yml` tests and builds pushes to `main`, runs browser
checks, uploads generated static assets, and deploys through the `github-pages`
environment. Set repository Settings → Pages → Source to GitHub Actions.

The workflow uses the configured Pages base path as `PUBLIC_URL`. Use the same
value for local builds and browser checks when testing repository-prefixed hosting.
Generated directory indexes support direct visits to `/v1` and retained `/v0`
routes. `404.html` provides client-side recovery for unknown paths with an HTTP 404;
`.nojekyll` preserves the static output.

Canonical URLs are configured for `https://himanshu.dev` in the metadata generator
and client metadata. Forks should update both before publishing. Configure a custom
domain only when its DNS is ready; Pages can redirect the default URL to that domain.
Pages does not apply the response headers in `render.yaml` or run the Node API.

## Render

`render.yaml` defines a static service with:

- Build command `npm ci && npm run build`, using Node.js 22 or newer.
- Publish directory `build` and SPA fallback to `/index.html`.
- Generated metadata pages for public routes.
- Immutable caching for hashed assets.
- Nosniff, referrer, framing, and device-permission headers.
- A report-only CSP that requires deployment-specific compatibility review before enforcement.

Check the target service and production branch before applying the configuration.
Publish generated assets only; do not upload `.env`, source directories, credentials,
or private reference material.

## Validation

Run the [README validation commands](../README.md#validation). Keep validation
output in a temporary `BUILD_PATH` because the repository tracks build artifacts.
For the browser suite, install Chrome/Chromium or set `CHROME_BIN`; pass the same
`PUBLIC_URL` and `BUILD_PATH` used for the build. It starts an isolated temporary
browser profile and a loopback server, then removes both.

Browser checks exercise project-card clicks, keyboard navigation, direct URLs,
return anchors, résumé access, legacy routes, assistant opt-in placement and
evidence search, video frame sizing through viewport changes, and responsive
layouts in both themes. Video geometry checks block third-party playback requests;
check actual video playback separately after deployment. No model is downloaded.

Manually check deployed headers, source links, social previews, sitemap, keyboard
focus, and browser-model loading, cancellation, reset, and unloading on target
devices. Automated checks are not a full accessibility or performance certification.

## Dependencies and browser model delivery

`npm run audit:browser` matches installed browser-runtime dependencies against
npm's advisory report. Review full-tree development/build-tool advisories too;
the scoped check is not proof of exploitability or overall security. Avoid forced
upgrades that replace the working build toolchain without a migration plan.
Build trusted source in CI and never expose the CRA development server publicly.

WebLLM/Qwen assets are downloaded from dependency-configured hosts after visitor
opt-in and may be cached by the browser. HTTPS, WebGPU, adequate GPU memory, and
a compatible browser are required. Keep evidence search available on unsupported
devices. The initial portfolio bundle does not load the inference runtime.

## Optional API

A separate API deployment requires reverse-proxy routing to `/api/chat`, server-only
provider credentials, origin configuration, shared abuse limits, spending controls,
and privacy review. Neither the Pages workflow nor the Render static service runs
it. See the [API configuration and limits](ai-assistant.md).
