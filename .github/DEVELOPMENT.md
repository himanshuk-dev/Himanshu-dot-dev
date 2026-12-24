# Development guide

Requires Node.js 22 or newer and npm. Fork the repository for your own copy, then
clone your fork and install the locked dependencies:

```sh
git clone https://github.com/<your-username>/Himanshu-dot-dev.git
cd Himanshu-dot-dev
npm ci
npm start
```

Open `http://localhost:3000/v1`. The portfolio and default assistant need no API
key or backend. The optional provider API is documented [here](../docs/ai-assistant.md).

Use the [README validation commands](../README.md#validation) before opening
a PR. Build output is tracked, so validate with a temporary `BUILD_PATH`. Browser
checks need Chrome/Chromium; `CHROME_BIN` can select its executable. Local shell
commands in the README use POSIX environment-variable syntax.

Follow the style of the surrounding code and keep formatting changes focused on
the files you edit. Use `npm start` for development and the scripts in
`package.json` for validation, builds, and optional API work.

See [content management](../docs/content-management.md) for shared factual records,
[deployment](../docs/deployment.md) for hosting configuration, and
[contribution guidelines](CONTRIBUTING.md) for the PR process.
