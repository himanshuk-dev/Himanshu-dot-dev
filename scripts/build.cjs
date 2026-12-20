// Keep production artifacts free of source maps, including dependency maps that
// reference unpublished TypeScript sources. Development maps remain available.
const { spawnSync } = require('node:child_process');
const result = spawnSync(process.execPath, [require.resolve('react-scripts/scripts/build')], {
  stdio: 'inherit', env: { ...process.env, GENERATE_SOURCEMAP: 'false' },
});
process.exit(result.status === null ? 1 : result.status);
