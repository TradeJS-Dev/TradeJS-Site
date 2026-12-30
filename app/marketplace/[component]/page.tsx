import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown, { type Components } from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { MarketplaceBacktestCommands } from '@/components/tradejs/marketplace-backtest-commands';
import { MarketplaceExitExample } from '@/components/tradejs/marketplace-exit-example';
import { MarketplaceDetail } from '@/components/tradejs/marketplace-detail';
import { AdaptiveTrendChannelExits } from '@/components/tradejs/marketplace-signal-chart/adaptive-trend-channel-exits';
import { HeadAndShouldersExit } from '@/components/tradejs/marketplace-signal-chart/head-and-shoulders-exit';
import { StrategySignalChart } from '@/components/tradejs/marketplace-signal-chart';
import type { StrategySlug } from '@/components/tradejs/marketplace-signal-chart/examples';
import type { Locale } from '@/lib/i18n';
import { catalog, componentPath, type CatalogItem } from '@/lib/marketplace';
import { componentTitle } from '@/lib/marketplace-examples';
import maBacktest from '@/public/marketplace/reports/ma-strategy.json';
import signalsBacktest from '@/public/marketplace/reports/trading-signals.json';
import type { MarketplaceBacktestReport } from '@/components/tradejs/marketplace-backtest';
import packages from '@/content/marketplace/npm-packages.json';
import type { MarketplacePackage } from '@/lib/marketplace-packages';
import defaults from '@/content/marketplace/strategy-defaults.json';
import { componentConfigurationGroups, componentConfigurationTable, configurationGroups, configurationTable, type StrategyDefaults } from '@/lib/marketplace-configuration';
import { MarketplaceConfigurationKeys } from '@/components/tradejs/marketplace-configuration-keys';
import { MarketplaceCodeBlock } from '@/components/tradejs/marketplace-code-block';
import { exitExamples } from '@/lib/marketplace-exits';
import { absoluteUrl } from '@/lib/site-config';
import { bundledPlugins, getPlugins, pluginItem } from '@/lib/marketplace-plugins';
import type { PluginRelease } from '@/lib/plugin-registry';
import '../marketplace.css';
import './detail.css';

type PageProps = { params: Promise<{ component: string }> };

export const dynamicParams = true;
export const revalidate = 3600;

function prepareReport(report: typeof maBacktest | typeof signalsBacktest): MarketplaceBacktestReport {
  if ('averages' in report && report.averages.length !== report.candles.length) {
    throw new Error('Expected one moving average pair per candle');
  }
  return {
    ...report,
    candles: report.candles.map(([time, open, high, low, close]) => [time, open, high, low, close]),
    trades: report.trades.map(({ side, ...trade }) => {
      if (side !== 'LONG' && side !== 'SHORT') throw new Error(`Unexpected backtest side: ${side}`);
      return { ...trade, side };
    }),
  };
}

const backtests = new Map([
  ['ma-strategy', prepareReport(maBacktest)],
  ['trading-signals', prepareReport(signalsBacktest)],
]);

export function generateStaticParams() {
  return [...catalog, ...bundledPlugins].map(({ id }) => ({ component: id }));
}

async function getItem(params: PageProps['params']) {
  const { component } = await params;
  const item = catalog.find(({ id }) => id === component);
  if (item) return { item };
  const plugin = (await getPlugins()).find(({ id }) => id === component);
  if (!plugin) notFound();
  return { item: pluginItem(plugin), plugin };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { item } = await getItem(params);
  const canonical = componentPath(item);
  const title = componentTitle(item.id, item.name, item.category);
  const description = item.description.en;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | TradeJS`,
      description,
      url: absoluteUrl(canonical),
    },
    twitter: { title: `${title} | TradeJS`, description },
  };
}

const markdownComponents: Components = {
  a({ href, children }) {
    return href?.startsWith('/marketplace') || href === '/risks'
      ? <Link href={href}>{children}</Link>
      : <a href={href}>{children}</a>;
  },
  h2({ id, children }) {
    // Preserve anchors that were explicitly set in the original articles.
    const explicit = typeof children === 'string' && children.match(/^(.*) \{#([\w-]+)\}$/);
    return explicit ? <h2 id={explicit[2]}>{explicit[1]}</h2> : <h2 id={id}>{children}</h2>;
  },
  table({ children }) {
    return <div className="marketplace-table" tabIndex={0}><table>{children}</table></div>;
  },
  pre({ node, children }) {
    const codeNode = node?.children.find((child) => child.type === 'element' && child.tagName === 'code');
    if (codeNode?.type !== 'element') return <pre tabIndex={0}>{children}</pre>;
    const code = codeNode.children.map((child) => child.type === 'text' ? child.value : '').join('');
    return <MarketplaceCodeBlock code={code.replace(/\n$/, '')} />;
  },
};

async function readArticle(item: CatalogItem, locale: Locale, strategyDefaults?: StrategyDefaults) {
  const file = path.join(process.cwd(), 'content', 'marketplace', locale, `${item.id}.md`);
  const source = await readFile(file, 'utf8');
  const table = source.match(strategyDefaults ? configurationTable : componentConfigurationTable)?.[0];
  if (!table) throw new Error(`Missing configuration table for ${item.id} (${locale})`);
  const content = source.replace(table, '<!-- configuration-table -->\n');

  return content.split(/^(<!-- signal-chart -->|<!-- channel-exits -->|<!-- head-and-shoulders-exit -->|<!-- exit-example -->|<!-- configuration-table -->|<!-- backtest-commands -->|<span id="[^"]+"><\/span>)$/m).map((section, index) => {
    if (section === '<!-- backtest-commands -->') {
      return <MarketplaceBacktestCommands key={index} item={item} locale={locale} defaultInterval={strategyDefaults?.params.INTERVAL} />;
    }
    if (section === '<!-- configuration-table -->') {
      const config = strategyDefaults ? configurationGroups(table, strategyDefaults, locale) : componentConfigurationGroups(table);
      const groups = config.map(({ title, rows }) => ({
        title,
        rows: rows.map(({ description, parameters }) => ({
          parameters,
          description: (
            <Markdown components={{ ...markdownComponents, p: ({ children }) => <>{children}</> }}>
              {description}
            </Markdown>
          ),
        })),
      }));
      return <MarketplaceConfigurationKeys
        key={index}
        groups={groups}
        version={strategyDefaults?.version}
        packageName={item.packageName}
        locale={locale}
      />;
    }
    if (section === '<!-- exit-example -->') {
      return <MarketplaceExitExample
        key={index}
        example={exitExamples[item.id]}
        defaults={strategyDefaults}
        locale={locale}
        strategy={item.id as StrategySlug}
      />;
    }
    if (section === '<!-- channel-exits -->') {
      return <AdaptiveTrendChannelExits key={index} locale={locale} />;
    }
    if (section === '<!-- head-and-shoulders-exit -->') {
      return <HeadAndShouldersExit key={index} locale={locale} />;
    }
    if (section === '<!-- signal-chart -->') {
      return <StrategySignalChart key={index} strategy={item.id as StrategySlug} locale={locale} />;
    }
    const anchor = section.match(/^<span id="([^"]+)"><\/span>$/);
    if (anchor) return <span key={index} className="marketplace-article-anchor" id={anchor[1]} />;

    return (
      <Markdown key={index} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={markdownComponents}>
        {section}
      </Markdown>
    );
  });
}

function pluginArticle({ card, metadata, id }: PluginRelease, locale: Locale) {
  const ru = locale === 'ru';
  return <>
    <p>{card.detail[locale]}</p>
    <h2 id="configuration-table">{ru ? 'Как использовать' : 'Usage'}</h2>
    <p>{card.instructions[locale]}</p>
    {id === 'lightweight-charts' && <>
      <p>
        {ru ? 'Исходные сигналы для этого графика показаны в ' : 'To check the signal behind each fill, open the '}
        <Link href="/marketplace/trading-signals#backtest-report">
          {ru ? 'бэктесте Trading Signals с SMA 9 и 21' : 'Trading Signals SMA 9/21 backtest'}
        </Link>.
      </p>
      <p>
        {ru
          ? 'Сделки на графике смоделированы. Бэктест не гарантирует будущую доходность.'
          : 'The chart shows simulated trades. Backtest results do not guarantee future returns.'}{' '}
        <Link href="/risks">{ru ? 'Риски торговли' : 'Trading risks'}</Link>
      </p>
      <p><a href="/marketplace/reports/lightweight-charts.html">
        {ru ? 'Открыть график с 18 сделками BTCUSDT' : 'Explore 18 BTCUSDT trades on the chart'}
      </a></p>
      <p><a href="/marketplace/reports/trading-signals.json" download="trading-signals.json">
        {ru ? 'Скачать отчёт Trading Signals' : 'Download the Trading Signals report'} (JSON)
      </a></p>
    </>}
    {id === 'ccxt' && <p>{ru
      ? 'В этом примере для торгового бота на TypeScript мы проверяем входные данные. Сравните время соседних свечей в результате. Для минутного интервала разница должна составлять 60 000 мс. Адаптер работает только на чтение.'
      : 'For a TypeScript trading bot, check the candle timestamps before calculating a signal. In this example, consecutive one-minute candles should be 60,000 ms apart. This adapter only reads data.'}</p>}
    {card.kind !== 'viewer' && <MarketplaceCodeBlock code={card.example} title="Terminal" />}
    <h2>{ru ? 'Ограничения' : 'Limitations'}</h2>
    <p>{card.limit[locale]}</p>
    <a href={`${metadata.source}/blob/v${metadata.version}/${ru ? 'README.ru.md' : 'README.md'}`}>
      {ru ? 'Подробная инструкция на GitHub' : 'Full instructions on GitHub'}
    </a>
  </>;
}

export default async function MarketplaceComponent({ params }: PageProps) {
  const { item, plugin } = await getItem(params);
  const strategyDefaults = plugin ? undefined : (defaults as Record<string, StrategyDefaults>)[item.name];
  const [en, ru] = plugin
    ? [pluginArticle(plugin, 'en'), pluginArticle(plugin, 'ru')]
    : await Promise.all([readArticle(item, 'en', strategyDefaults), readArticle(item, 'ru', strategyDefaults)]);
  return <MarketplaceDetail
    item={item}
    articles={{ en, ru }}
    defaults={strategyDefaults}
    backtest={backtests.get(item.id)}
    metadata={plugin?.metadata ?? (packages as Record<string, MarketplacePackage>)[item.packageName]}
    exitOutcome={exitExamples[item.id]?.outcome}
  />;
}
