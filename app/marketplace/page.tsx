import type { Metadata } from 'next';
import { Marketplace } from '@/components/tradejs/marketplace';
import packages from '@/content/marketplace/npm-packages.json';
import { absoluteUrl } from '@/lib/site-config';
import { getPlugins, pluginItem } from '@/lib/marketplace-plugins';
import './marketplace.css';

export const revalidate = 3600;

const title = 'Marketplace for trading strategies, adapters and plugins';
const description = 'Find trading strategies, exchange adapters, data providers, and other plugins for your TradeJS project.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/marketplace' },
  openGraph: { title: 'TradeJS Marketplace', description, url: absoluteUrl('/marketplace') },
  twitter: { title: 'TradeJS Marketplace', description },
};

export default async function MarketplacePage() {
  const plugins = (await getPlugins()).map(pluginItem);
  return <Marketplace plugins={plugins} publishedPackages={[...Object.keys(packages), ...plugins.map(p => p.packageName)]} />;
}
