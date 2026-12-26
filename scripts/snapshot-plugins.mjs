import { readFile, writeFile } from 'node:fs/promises';
import { discoverPlugins } from '../lib/plugin-registry.ts';

const file = new URL('../content/marketplace/plugin-releases.json', import.meta.url);
const previous = JSON.parse(await readFile(file, 'utf8'));
const releases = await discoverPlugins(async url => {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}, new Set(), previous);
if (!releases.length) throw new Error('No verified plugin releases');
await writeFile(file, JSON.stringify(releases, null, 2) + '\n');
for (const { packageName, metadata } of releases) console.log(`${packageName}@${metadata.version}`);
