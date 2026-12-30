import type { Metadata } from 'next';
import { TradingRisks } from '@/components/tradejs/trading-risks';
import { absoluteUrl } from '@/lib/site-config';

const title = 'Trading risks';
const description = 'Understand the limits of simulated returns, the risk of loss with leverage and what can go wrong with automated orders.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/risks' },
  openGraph: { title, description, url: absoluteUrl('/risks') },
  twitter: { title, description },
};

export default function RisksPage() {
  return <TradingRisks />;
}
