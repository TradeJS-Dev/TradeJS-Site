'use client';

import { Footer } from './footer';
import { Header } from './header';
import { useLocale } from './locale-provider';

const copy = {
  en: {
    intro: 'You can lose your entire trading capital. TradeJS helps you test strategies and automate orders. Its signals, indicators, model scores and examples do not constitute investment advice.',
    sections: [
      {
        title: 'Backtest results',
        text: 'A backtest simulates trades on historical data. Past results do not guarantee future returns. Settings chosen after seeing the results can overstate performance. Fees, liquidity and the price you actually get can change the outcome.',
      },
      {
        title: 'Leverage and stops',
        text: 'Leverage magnifies losses and can lead to liquidation. If the market moves past your stop before the order fills, you can lose more than you planned. Several positions can lose money at once.',
      },
      {
        title: 'Automated orders',
        text: 'You are responsible for your settings and trading decisions. Verify the account, network and risk limits before enabling live orders. Software errors, lost connections or exchange outages can leave an order’s status uncertain. Check orders and positions on the exchange before retrying.',
      },
    ],
    guide: 'What to check before enabling live orders',
    url: 'https://docs.tradejs.dev/introduction/trading-risks',
  },
  ru: {
    intro: 'При торговле можно потерять весь капитал. TradeJS помогает проверять стратегии и автоматизировать отправку заявок. Сигналы, индикаторы, оценки моделей и примеры не являются инвестиционными рекомендациями.',
    sections: [
      {
        title: 'Результаты бэктеста',
        text: 'Бэктест моделирует сделки на исторических данных и не гарантирует будущую доходность. Если подбирать настройки по результатам того же теста, оценка может оказаться завышенной. На бирже итог зависит от комиссий, ликвидности и фактической цены исполнения.',
      },
      {
        title: 'Кредитное плечо и стопы',
        text: 'Плечо увеличивает убытки и может привести к ликвидации позиции. Если цена пройдёт уровень стопа до исполнения заявки, можно потерять больше, чем планировалось. Несколько позиций могут принести убыток одновременно.',
      },
      {
        title: 'Автоматические заявки',
        text: 'Вы отвечаете за настройки и торговые решения. Перед запуском проверьте счёт, сеть и лимиты риска. Из-за ошибки программы, обрыва связи или сбоя биржи статус заявки может остаться неизвестным. Перед повторной отправкой проверьте заявки и позиции на бирже.',
      },
    ],
    guide: 'Что проверить перед включением заявок',
    url: 'https://docs.tradejs.dev/ru/introduction/trading-risks',
  },
};

export function TradingRisks() {
  const { locale, t } = useLocale();
  const labels = copy[locale];

  return (
    <div lang={locale}>
      <Header marketplace />
      <main className="mx-auto max-w-3xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {t.footer.risks}
        </h1>
        <p className="mt-6 text-lg leading-relaxed">{labels.intro}</p>
        {labels.sections.map(({ title, text }) => (
          <section key={title} className="mt-8">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 leading-7 text-muted-foreground">{text}</p>
          </section>
        ))}
        <a href={labels.url} className="mt-8 inline-block font-semibold text-primary underline underline-offset-4 hover:text-accent-hover">
          {labels.guide}
        </a>
      </main>
      <Footer />
    </div>
  );
}
