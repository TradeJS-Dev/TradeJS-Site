import { cache } from 'react';
import snapshot from '@/content/marketplace/plugin-releases.json';
import { catalog, moduleConfig, type CatalogItem } from './marketplace';
import { discoverPlugins, type PluginRelease } from './plugin-registry';

const reserved = new Set(catalog.map(item => item.id));
export const bundledPlugins = (snapshot as PluginRelease[]).filter(plugin => !reserved.has(plugin.id));

export const getPlugins = cache(async () => {
  if (process.env.NEXT_PHASE === 'phase-production-build') return bundledPlugins;
  try {
    return await discoverPlugins(async url => {
      const response = await fetch(url, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
        redirect: 'error',
      });
      if (!response.ok) throw new Error(`Plugin metadata unavailable (${response.status})`);
      return response.json();
    }, reserved, bundledPlugins);
  } catch {
    return bundledPlugins;
  }
});

export function pluginItem({ id, packageName, card, metadata }: PluginRelease): CatalogItem {
  const viewer = card.kind === 'viewer';
  return {
    id, packageName, category: 'plugins', name: card.name, description: card.summary,
    repository: metadata.source, version: metadata.version, viewer,
    config: viewer ? card.example : moduleConfig(card.kind, packageName),
  };
}
