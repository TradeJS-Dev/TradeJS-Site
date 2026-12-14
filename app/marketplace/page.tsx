import type { Metadata } from 'next';
import { Marketplace } from '@/components/tradejs/marketplace';
import packages from '@/content/marketplace/npm-packages.json';
import { absoluteUrl } from '@/lib/site-config';
import './marketplace.css';

const title = 'Marketplace';
const description = 'Find trading strategies, exchange adapters, data providers, and other plugins for your TradeJS project.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/marketplace' },
  openGraph: { title: 'TradeJS Marketplace', description, url: absoluteUrl('/marketplace') },
  twitter: { title: 'TradeJS Marketplace', description },
};

export default function MarketplacePage() {
  return <Marketplace publishedPackages={Object.keys(packages)} />;
}
