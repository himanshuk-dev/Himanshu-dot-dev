# Dependency review — release preparation

React Router was upgraded to 7.18.8 after the latest version 6 still matched runtime
advisories. Existing declarative routes and React 18 remain in use; imports now use
the consolidated `react-router` package. Tests and production build pass. Node 22+
is declared for the build and optional API. CRA's missing Babel plugin dependency
is explicitly declared rather than relying on transitive installation.

Compatible `npm audit fix` updates reduced the full dependency advisory count from
112 to 66. The remaining report includes one critical websocket-driver advisory and
other legacy CRA/Jest/development-tool findings. No force upgrade was used: npm's
suggested react-scripts@0.0.0 replacement would remove the working toolchain.

`npm run audit:browser` walks the declared browser-runtime dependency graph and
matches installed versions against npm's advisory report. The current check found
no matching browser-runtime advisories. This is not a proof that shipped code is
vulnerability-free or an analysis of exploitability. It also does not make the
remaining tooling findings harmless.

Publish only generated static assets. Do not expose the CRA development server.
The optional Node API is not needed for browser WebLLM mode. Build trusted source
in isolated CI, keep development endpoints on loopback and plan a separate toolchain
migration rather than hiding the remaining advisory report. Recheck advisories
before deployment because the report changes over time.
