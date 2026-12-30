import type { Category, Localized } from './marketplace';

export const examples = {
  'trading-signals': {
    name: 'Trading Signals',
    en: 'Backtest an SMA 9/21 crossover',
    ru: 'Проверить пересечение SMA 9 и 21 на истории',
  },
  'lightweight-charts': {
    name: 'Lightweight Charts',
    en: 'Replay 18 closed BTCUSDT trades',
    ru: 'Посмотреть 18 закрытых сделок BTCUSDT на графике',
  },
  ccxt: {
    name: 'CCXT',
    en: 'Read five closed candles from OKX',
    ru: 'Получить пять закрытых свечей с OKX',
  },
  indicatorts: {
    name: 'Indicator TS',
    en: 'Calculate Williams %R over 14 candles',
    ru: 'Рассчитать Williams %R по 14 свечам',
  },
  'pyth-hermes': {
    name: 'Pyth Hermes',
    en: 'Check when a quote became available',
    ru: 'Проверить время получения котировки',
  },
};

export const featuredPlugins = Object.keys(examples) as (keyof typeof examples)[];

const titles: Record<string, string> = {
  'trading-signals': 'Trading Signals SMA Crossover Backtest in TypeScript',
  'lightweight-charts': 'Lightweight Charts Backtest Replay for BTCUSDT',
  ccxt: 'CCXT in TypeScript for OKX Candle Data',
  indicatorts: 'Indicator TS Williams %R Example in TypeScript',
  'pyth-hermes': 'Pyth Hermes Price Feeds and Quote Timing',
  'ma-strategy': 'Moving Average Crossover Strategy and Backtest',
  trendline: 'TrendLine Breakout Strategy and Backtest Setup',
  defillama: 'DefiLlama Stablecoin Supply and DEX Volume',
  tokenomist: 'Tokenomist Token Unlock Calendar for ARB and OP',
  'trading-economics': 'Trading Economics Calendar and Forecast Data',
  cryptohftdata: 'CryptoHFTData Open Interest and Funding on Bybit',
  tardis: 'Tardis Historical Order Book Replay for Bybit',
  assetfeed: 'AssetFeed Bitcoin Mentions and Sentiment Data',
  glassnode: 'Glassnode Bitcoin Exchange Balance Data',
  coinglass: 'CoinGlass Spot Bitcoin ETF Flows',
  polymarket: 'Polymarket Outcome Prices and Spreads',
  predictasiax: 'PredictAsiaX Historical Prediction Market Quotes',
};

export function componentTitle(id: string, name: string, category: Category) {
  if (Object.hasOwn(titles, id)) return titles[id];
  switch (category) {
    case 'strategies': return `${name} Trading Strategy`;
    case 'connectors': return `${name} Market Data Adapter`;
    case 'plugins': return `${name} Plugin for TypeScript`;
  }
}

const destinations = {
  ...examples,
  'ma-strategy': { name: 'MaStrategy', en: 'Compare entry filters for a crossover', ru: 'Сравнить фильтры входа при пересечении средних' },
  indicators: { name: 'Indicators', en: 'Register a custom chart indicator', ru: 'Подключить свой индикатор на график' },
  bybit: { name: 'Bybit', en: 'Set up the Bybit adapter for backtesting', ru: 'Настроить адаптер Bybit для бэктеста' },
  'break-even': { name: 'Break-even', en: 'Move a stop to the entry price', ru: 'Перенести стоп на цену входа' },
} satisfies Record<string, Localized & { name: string }>;

type Destination = keyof typeof destinations;
const related: Record<string, Destination[]> = {
  'ma-strategy': ['trading-signals', 'lightweight-charts', 'indicatorts'],
  'trading-signals': ['lightweight-charts', 'ma-strategy', 'indicatorts'],
  'lightweight-charts': ['trading-signals', 'ma-strategy'],
  indicators: ['trading-signals', 'indicatorts', 'pyth-hermes'],
  indicatorts: ['trading-signals', 'indicators'],
  ccxt: ['bybit', 'pyth-hermes', 'trading-signals'],
  'pyth-hermes': ['ccxt', 'indicators'],
  base: ['bybit', 'indicators', 'trading-signals'],
};

export function nextExamples(id: string, category: Category) {
  const fallbacks: Record<Category, Destination[]> = {
    strategies: ['trading-signals', 'break-even'],
    connectors: ['ccxt', 'trading-signals'],
    plugins: ['pyth-hermes', 'ccxt'],
  };
  const ids = Object.hasOwn(related, id) ? related[id] : fallbacks[category];
  return ids.filter(key => key !== id).map(key => ({
    ...destinations[key],
    id: key,
    href: `/marketplace/${key}${key === 'trading-signals' ? '#backtest-report' : ''}`,
  }));
}
