import { loadEnvFile } from 'node:process';
import { resolve } from 'node:path';
export function loadServerEnvironment(root=process.cwd()) {
  // Existing deployment variables win, followed by local overrides, then defaults.
  for (const name of ['.env.local', '.env']) {
    try { loadEnvFile(resolve(root,name)); }
    catch (error) { if(error.code!=='ENOENT') throw new Error(`Unable to load server configuration from ${name}`); }
  }
}
