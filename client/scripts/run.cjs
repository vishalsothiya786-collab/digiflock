/*
 * Launches Vite with the RNG fallback preloaded in this process AND every child process it starts
 * (esbuild runs as a child process, which is where the "entropy source strength too weak" error appeared).
 * Usage: node scripts/run.cjs [dev|build|preview] [...vite args]
 */
const { spawn } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const shim = path.join(__dirname, 'rng-shim.cjs').replace(/\\/g, '/'); // forward slashes + quotes survive spaces in paths
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const env = { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --require "${shim}"`.trim() };

const args = process.argv.slice(2);
const child = spawn(process.execPath, [viteBin, ...args], { stdio: 'inherit', env, cwd: root });
child.on('exit', (code, signal) => process.exit(signal ? 1 : code ?? 0));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig));