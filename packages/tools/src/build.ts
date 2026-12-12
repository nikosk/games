import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gamePath, games } from '../../../catalog.js';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const output = join(root, 'docs');
const staging = join(root, '.docs-build');

const launcherFiles = [
  'index.html',
  'app.css',
  'app.js',
  'catalog.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
] as const;

async function copy(relativeSource: string, relativeDestination = relativeSource): Promise<void> {
  const destination = join(staging, relativeDestination);
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(root, relativeSource), destination, { recursive: true });
}

async function listFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(path));
    else if (entry.isFile()) files.push(path.slice(staging.length + 1).replaceAll('\\', '/'));
  }
  return files;
}

async function buildServiceWorker(): Promise<void> {
  const files = (await listFiles(staging)).sort();
  const hash = createHash('sha256');
  // Each file's own hash lets the tablet reuse unchanged files from the last release.
  const fileHashes: Record<string, string> = {};
  for (const file of files) {
    const content = await readFile(join(staging, file));
    fileHashes[file] = createHash('sha256').update(content).digest('hex').slice(0, 16);
    hash.update(file);
    hash.update(content);
  }
  const source = await readFile(join(root, 'service-worker.js'), 'utf8');
  hash.update(source);
  const version = hash.digest('hex').slice(0, 12);
  await writeFile(join(staging, 'service-worker.js'), source
    .replace('__CACHE_VERSION__', version)
    .replace('__PRECACHE_FILES__', JSON.stringify(fileHashes)));
}

function run(command: string, args: string[], cwd: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${command} ${args.join(' ')} exited with code ${code ?? 'unknown'}`));
      }
    });
  });
}

async function buildSandcastleSmash(): Promise<void> {
  const require = createRequire(import.meta.url);
  const matter = require.resolve('matter-js/build/matter.min.js');
  await cp(matter, join(staging, 'matter.min.js'));
  await cp(join(dirname(matter), '..', 'LICENSE'), join(staging, 'matter-js.LICENSE.txt'));

  const filename = 'sandcastle-smash.html';
  const source = await readFile(join(root, 'games', 'sandcastle-smash', filename), 'utf8');
  // Keep the source HTML playable on its own and use a local script in the PWA.
  const html = source.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/matter-js@[^/]+\/build\/matter\.min\.js/, 'matter.min.js');
  if (html === source) throw new Error('Missing Matter.js script in Sandcastle Smash');
  await writeFile(join(staging, filename), html);
}

async function buildGames(): Promise<void> {
  for (const game of games) {
    const path = gamePath(game);
    if (game.id === 'sandcastle-smash') {
      await buildSandcastleSmash();
    } else if (path.endsWith('.html') && !path.includes('/')) {
      await copy(path);
    } else {
      const directory = join('games', game.id);
      await run('npm', ['run', 'build'], join(root, directory));
      await copy(join(directory, 'dist'), game.id);
    }
  }
}

async function build(): Promise<void> {
  await rm(staging, { recursive: true, force: true });
  await mkdir(staging, { recursive: true });

  try {
    for (const file of launcherFiles) await copy(file);
    await buildGames();
    await buildServiceWorker();

    await rm(output, { recursive: true, force: true });
    await rename(staging, output);
    console.log(`Built portfolio: ${output}`);
  } catch (error) {
    await rm(staging, { recursive: true, force: true });
    throw error;
  }
}

await build();
