Синяя линия показывает среднюю цену закрытия за 9 свечей, жёлтая — за 21. Обе рассчитывает библиотека [trading-signals](https://github.com/bennycode/trading-signals). В [разборе сделок](#backtest-report) нажмите «Вход», чтобы увидеть значения обеих средних на свече сигнала.

В примере на JavaScript использованы 672 закрытые свечи по 15 минут. Проверьте пересечение скользящих средних и [откройте тот же бэктест в Lightweight Charts](/marketplace/lightweight-charts), чтобы разобрать 18 закрытых сделок. В конце периода ещё одна позиция оставалась открытой.

## Как вывести линии на график

Добавьте пакет в список `indicators` в файле `tradejs.config.ts`, сохранив остальные модули проекта. Перезапустите TradeJS. В меню индикаторов включите **Trading Signals · SMA 9** и **Trading Signals · SMA 21**. Каждая линия начинается с первой свечи, для которой накопилось достаточно данных.

В TradeJS 3.1.30 история графика возвращает до 50 последних значений каждой линии. В разборе ниже есть данные за всю неделю.

## Ключи конфигурации

| Ключ | Значение по умолчанию | Назначение |
| --- | --- | --- |
| `indicators` | `[]` | Добавьте `@tradejs/plugin-trading-signals` для расчёта средних и вывода линий на график. |
| `strategies` | `[]` | Для бэктеста добавьте `@tradejs/plugin-trading-signals/example`. Для графика этот модуль не нужен. |
| `MAX_LOSS_VALUE` | `10` | Запрос риска на один вход в примере, в USDT. |
| `INTERVAL` | `15` | Длительность свечи в минутах в примере. |

## Как проверить линии без базы данных

Установите плагин и сохраните [trading-signals.json](/marketplace/reports/trading-signals.json) в папке проекта. Выполните в ней команду с Node.js 24. Она возьмёт для прогрева 21 предыдущую цену закрытия и сверит обе линии с графиком для всех 672 свечей. Если значения совпали, вы увидите `Verified candles 672`.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { movingAverages, fastKey, slowKey } from '@tradejs/plugin-trading-signals';

const report = JSON.parse(readFileSync('trading-signals.json', 'utf8'));
const bars = report.warmupCloses.map(close => ({ close }));
for (const [i, candle] of report.candles.entries()) {
  bars.push({ close: candle[4] });
  const sma = movingAverages(bars);
  assert.deepEqual([sma[fastKey], sma[slowKey]], report.averages[i]);
}
console.log('Verified candles', report.candles.length);
JS
```

## Как повторить бэктест

Установите дополнительный пакет для расчёта количества и добавьте пример в конфигурацию проекта. В отдельном учебном проекте с коннекторами TradeJS можно использовать весь фрагмент.

```sh
npm install --save-exact @tradejs/strategy-kit@3.0.7
```

```ts
import { defineConfig } from '@tradejs/core/config';

export default defineConfig({
  connectors: ['@tradejs/connectors'],
  indicators: ['@tradejs/plugin-trading-signals'],
  strategies: ['@tradejs/plugin-trading-signals/example'],
});
```

[TradingSignalsCross](https://github.com/TradeJS-Dev/TradeJS-Plugin-Trading-Signals/blob/main/src/example.ts) работает только в бэктесте. Он сравнивает средние на двух последних закрытых свечах. Для этого нужны 22 свечи подряд. Пересечение снизу вверх даёт сигнал на покупку, сверху вниз — на продажу. Пока позиция открыта, стратегия пропускает следующие сигналы.

Вход моделируется на открытии следующей свечи. Стоп отстоит от расчётной цены на 1%, цель — на 2%. В примере на BTCUSDT убыток от цены исполнения до исходного стопа составляет 8,09–8,10 USDT. С резервом на издержки расчётный риск равен 10 USDT в обоих направлениях. При разрыве цены фактический убыток может оказаться больше.

Для прогона использовали TradeJS CLI `3.1.31-beta.365` и локальную сборку плагина. Её исполняемые файлы совпадают с опубликованной версией `0.1.1`. Для проверки по файлу достаточно стабильного TradeJS `3.1.30`.

Ниже показан один контракт Bybit за 29 ноября – 5 декабря 2026 года по UTC. Для повтора нужны свечи с 30 сентября с учётом прогрева. Команды и файл со свечами за тестовую неделю находятся в разделе «Условия и повтор прогона».
