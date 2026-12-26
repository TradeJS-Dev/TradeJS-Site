import { isDeepStrictEqual } from 'node:util';
import type { MarketplacePackage } from './marketplace-packages';

const kinds = ['indicators', 'connectors', 'dataProviders', 'viewer'] as const;
type Translation = { en: string; ru: string };
export type PluginCard = {
  name: string;
  kind: typeof kinds[number];
  summary: Translation;
  detail: Translation;
  instructions: Translation;
  example: string;
  limit: Translation;
};

export type PluginRelease = {
  id: string;
  packageName: string;
  card: PluginCard;
  metadata: MarketplacePackage;
};

type ReadJson = (url: string) => Promise<unknown>;
const registry = 'https://registry.npmjs.org';
const stable = /^\d+\.\d+\.\d+$/;
const pluginName = /^@tradejs\/plugin-([a-z][a-z0-9]*(?:-[a-z0-9]+)*)$/;
const repository = /^git\+https:\/\/github\.com\/(TradeJS-Dev\/TradeJS-Plugin-([a-z0-9-]+))\.git$/i;
const object = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const text = (value: unknown, limit: number): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= limit;

function validCard(card: unknown): card is PluginCard {
  if (!object(card) || !text(card.name, 80) || !text(card.example, 3000) ||
      !kinds.some(kind => kind === card.kind)) return false;
  return ['summary', 'detail', 'instructions', 'limit'].every(key => {
    const field = card[key];
    const max = key === 'summary' ? 350 : 1500;
    return object(field) && text(field.en, max) && text(field.ru, max);
  });
}

// npm publishes before the release workflow pushes its verified public tag.
async function readRelease(packageName: string, id: string, read: ReadJson): Promise<PluginRelease | undefined> {
  const data = await read(`${registry}/@tradejs%2fplugin-${id}`);
  if (!object(data) || !object(data['dist-tags']) || !object(data.versions) || !object(data.time)) return;
  const version = data['dist-tags'].latest;
  if (typeof version !== 'string' || !stable.test(version)) return;
  const manifest = data.versions[version];
  const date = data.time[version];
  if (!object(manifest) || manifest.name !== packageName || manifest.version !== version || manifest.deprecated ||
      typeof date !== 'string' || !Number.isFinite(Date.parse(date)) ||
      typeof manifest.gitHead !== 'string' || !/^[0-9a-f]{40}$/.test(manifest.gitHead) ||
      !object(manifest.repository) || typeof manifest.repository.url !== 'string' ||
      manifest.homepage !== `https://tradejs.dev/marketplace/${id}` ||
      !validCard(manifest.tradejsMarketplace)) return;
  const repo = manifest.repository.url.match(repository);
  if (!repo || repo[2].toLowerCase() !== id) return;
  const tag = await read(`https://raw.githubusercontent.com/${repo[1]}/v${version}/package.json`);
  if (!object(tag) || tag.name !== packageName || tag.version !== version ||
      !isDeepStrictEqual(tag.tradejsMarketplace, manifest.tradejsMarketplace) ||
      !isDeepStrictEqual(tag.repository, manifest.repository) ||
      !isDeepStrictEqual(tag.peerDependencies, manifest.peerDependencies)) return;
  const peerRanges: Record<string, string> = {};
  if (object(tag.peerDependencies)) {
    for (const [peer, range] of Object.entries(tag.peerDependencies)) {
      if (peer.startsWith('@tradejs/') && text(range, 100)) peerRanges[peer] = range;
    }
  }
  return {
    id, packageName, card: manifest.tradejsMarketplace,
    metadata: {
      version, latest: version, source: `https://github.com/${repo[1]}`,
      node: object(tag.engines) && text(tag.engines.node, 60) ? tag.engines.node : undefined,
      peerRanges,
      releases: [{ version, date: date.slice(0, 10), commit: manifest.gitHead }],
    },
  };
}

export async function discoverPlugins(read: ReadJson, reserved: Set<string>, snapshot: PluginRelease[]) {
  const plugins = new Map(snapshot.filter(p => !reserved.has(p.id)).map(p => [p.id, p]));
  const names = await read(`${registry}/-/org/tradejs/package`);
  if (!object(names)) throw new Error('Invalid npm organization response');
  const ids = Object.keys(names).flatMap(name => {
    const id = name.match(pluginName)?.[1];
    return id && !reserved.has(id) && !Object.hasOwn(Object.prototype, id) ? [id] : [];
  });
  const results = await Promise.allSettled(ids.map(id => readRelease(`@tradejs/plugin-${id}`, id, read)));
  for (const result of results) {
    if (result.status === 'rejected' || !result.value) continue;
    const plugin = result.value;
    const previous = plugins.get(plugin.id);
    if (!previous || previous.metadata.version.localeCompare(plugin.metadata.version, 'en', { numeric: true }) <= 0) {
      plugins.set(plugin.id, plugin);
    }
  }
  return [...plugins.values()].sort((a, b) => a.id.localeCompare(b.id));
}
