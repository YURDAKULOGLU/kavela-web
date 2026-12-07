// The showcase (yurdakul.net.tr) runs this with PREVIEW_BASE_PATH=/<slug> and serves ./out.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const base = process.env.PREVIEW_BASE_PATH || '/kavela';
const run = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], { stdio: 'inherit', env: { ...process.env, PREVIEW_BASE_PATH: base } });
if (run.status !== 0) process.exit(run.status ?? 1);
if (!existsSync('out/index.html')) { console.error('build-preview: out/index.html is missing'); process.exit(1); }
const check = spawnSync(process.execPath, ['scripts/verify-preview.mjs', 'out', base], { stdio: 'inherit' });
process.exit(check.status ?? 1);
