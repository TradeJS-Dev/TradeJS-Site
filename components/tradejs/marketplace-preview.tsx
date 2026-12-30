'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Activity, ArrowRight, Plug, Puzzle } from 'lucide-react';
import { catalog, componentPath, marketplaceCategoryAnchor } from '@/lib/marketplace';
import { examples, featuredPlugins } from '@/lib/marketplace-examples';
import { useLocale } from './locale-provider';

const featured = catalog.filter(({ id }) => ['breakout', 'bybit', 'indicators', 'predictasiax'].includes(id));

const copy = {
  en: {
    intro: 'Explore strategies, exchange adapters, data providers, and other plugins. Each component has a setup example for',
    allPlugins: 'All plugins',
    open: 'Explore Marketplace',
    strategies: 'Strategy',
    connectors: 'Exchange adapter',
    plugins: 'Plugin',
    dataProvider: 'Data provider',
    heading: 'TypeScript backtest examples',
    replay: 'Follow a moving average crossover from the signal candle to the next open. The blue and yellow lines show the first day of the BTCUSDT backtest.',
    watch: 'Open the interactive backtest',
    integrations: 'Featured integrations',
  },
  ru: {
    intro: 'Выберите стратегию, адаптер биржи, источник данных или другой плагин. У каждого компонента есть пример подключения в',
    allPlugins: 'Все плагины',
    open: 'Открыть Marketplace',
    strategies: 'Стратегия',
    connectors: 'Адаптер биржи',
    plugins: 'Плагин',
    dataProvider: 'Источник данных',
    heading: 'Примеры бэктестов на TypeScript',
    replay: 'Посмотрите, как после пересечения средних симулятор открывает позицию на следующей свече. На графике первый день бэктеста BTCUSDT.',
    watch: 'Разобрать сделки на графике',
    integrations: 'Примеры интеграций',
  },
} as const;

const appearance = {
  strategies: { Icon: Activity, classes: 'bg-primary/10 text-primary' },
  connectors: { Icon: Plug, classes: 'bg-info/10 text-info' },
  plugins: { Icon: Puzzle, classes: 'bg-violet-400/10 text-violet-300' },
};

export function MarketplacePreview({ chart }: { chart: ReactNode }) {
  const { locale } = useLocale();
  const labels = copy[locale];

  return (
    <section aria-labelledby="marketplace-preview-title" className="border-b border-border bg-surface/40 px-4 py-14 lg:px-8 lg:py-20">
      <div className="blueprint-grid mx-auto grid max-w-6xl gap-8 rounded-2xl border border-border bg-surface p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-10">
        <div>
          <h2 id="marketplace-preview-title" className="text-4xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">
            Marketplace
          </h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
            {labels.intro}{' '}<code className="font-mono text-[0.86em] text-foreground">tradejs.config.ts</code>.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {labels.open} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href={`/marketplace#${marketplaceCategoryAnchor.plugins}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              {labels.allPlugins} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ul className="divide-y divide-border rounded-xl border border-border bg-background/85">
          {featured.map((item) => {
            const { Icon, classes } = appearance[item.category];
            return (
              <li key={item.id}>
                <Link
                  href={componentPath(item)}
                  className="group flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-4"
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${classes}`}>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-semibold text-foreground">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.id === 'predictasiax' ? labels.dataProvider : labels[item.category]}
                    </span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div id="examples" className="mx-auto mt-10 grid max-w-6xl scroll-mt-24 gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:px-10">
        <div className="min-w-0">
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{labels.heading}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{labels.replay}</p>
          {chart}
          <Link className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            href="/marketplace/trading-signals#backtest-report">
            {labels.watch} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label={labels.integrations} className="min-w-0">
          <h3 className="mb-1 text-lg font-bold">{labels.integrations}</h3>
          <ul className="divide-y divide-border">
            {featuredPlugins.map(id => (
              <li key={id}>
                <Link
                  href={componentPath({ id })}
                  prefetch={false}
                  className="group flex items-center justify-between gap-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>
                    <span className="block font-semibold group-hover:text-primary">{examples[id].name}</span>
                    <span className="block text-sm text-muted-foreground">{examples[id][locale]}</span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
