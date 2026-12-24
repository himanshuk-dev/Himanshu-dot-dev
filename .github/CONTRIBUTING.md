# Contributing

Focused bug fixes, documentation improvements, and pull requests are welcome.
Please follow the [code of conduct](CODE_OF_CONDUCT.md).

## Report an issue

[Open an issue](https://github.com/himanshuk-dev/Himanshu-dot-dev/issues) with the
route, browser, viewport size, expected behavior, and reproduction steps. Screenshots
are helpful for UI issues. Discuss substantial features before implementing them.

Do not include credentials, private conversations, or operational information in
issues, screenshots, fixtures, or source changes.

## Submit a pull request

1. Follow the [development guide](DEVELOPMENT.md), create a branch, and make a focused change.
2. Keep commits small and descriptive. Conventional prefixes such as `fix:`, `feat:`, and `docs:` make the intent clear.
3. Run the relevant [validation commands](../README.md#validation). For application changes, run the frontend, API, metadata, build, artifact, and browser checks.
4. Describe the problem, resulting behavior, and validation in the PR. For UI changes, include the affected routes and desktop/mobile verification.

Keep factual-content changes separate from implementation changes when practical.
Preserve stable project and employment IDs, retain known limitations, and avoid
unsupported qualification or outcome claims. See
[content management](../docs/content-management.md) for the shared record schema.

Do not commit validation build output, environment files, or private material.
The repository tracks build artifacts, so use a temporary `BUILD_PATH` when testing.
The verification workflow runs tests, build checks, and browser regressions on PRs;
merging to `main` also triggers the Pages deployment workflow.
