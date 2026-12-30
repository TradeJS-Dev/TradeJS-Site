import type { Locale } from './i18n';
import type { StrategyExample } from '@/components/tradejs/marketplace-signal-chart/examples';

export type ExitOutcome = 'close' | 'partial' | 'protect';
export type ExitPlot = 'time' | 'cross' | 'line' | 'trail' | 'partial' | 'opposite' | 'zone' | 'retest' | 'protect' | 'context';

export type ExitExample = {
  trigger: Record<Locale, string>;
  keys: string[];
  outcome: ExitOutcome;
  plot?: ExitPlot;
} | {
  outcome: 'planned';
  title: Record<Locale, string>;
  chart: StrategyExample;
};

export const exitExamples: Record<string, ExitExample> = {
  'head-and-shoulders': {
    trigger: {
      en: "An opposite head-and-shoulders pattern confirms while the position is open.",
      ru: "Пока позиция открыта, подтверждается фигура «голова и плечи» в другую сторону.",
    },
    keys: ["HEADSHOULDERS_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
  },
  'breakout': {
    trigger: {
      en: "The score confirms an opposite entry, or the moving-average trend turns against the position.",
      ru: "Оценка подтверждает встречный вход или тренд по скользящим средним разворачивается против позиции.",
    },
    keys: [],
    outcome: 'close',
    plot: 'opposite',
  },
  'triangle': {
    trigger: {
      en: "A confirmed break of a triangle points against the open position.",
      ru: "Подтверждается пробой границы треугольника против открытой позиции.",
    },
    keys: ["TRIANGLE_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'adaptive-momentum-ribbon': {
    trigger: {
      en: "The ribbon gives an opposite signal, or the active setup is invalidated.",
      ru: "Лента даёт встречный сигнал или условия текущего сигнала перестают выполняться.",
    },
    keys: ["AMR_EXIT_ON_OPPOSITE_SIGNAL","AMR_EXIT_ON_INVALIDATION"],
    outcome: 'close',
    plot: 'opposite',
  },
  'adaptive-trend-channel': {
    trigger: {
      en: "Price breaks the active channel boundary against the position, or the channel flips the other way.",
      ru: "Цена пробивает границу рабочего канала против позиции или канал разворачивается.",
    },
    keys: ["ADAPTIVE_TREND_CHANNEL_EXIT_ON_CHANNEL_BREAK","ADAPTIVE_TREND_CHANNEL_EXIT_ON_OPPOSITE_FLIP","ADAPTIVE_TREND_CHANNEL_EXIT_CONFIRMATION_BARS"],
    outcome: 'close',
  },
  'bat': {
    trigger: {
      en: "An opposite Bat confirms at D.",
      ru: "Подтверждается точка D встречной фигуры Bat.",
    },
    keys: ["BAT_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'crab': {
    trigger: {
      en: "The last pivot of an opposite Crab pattern is confirmed.",
      ru: "Подтверждается последняя точка встречной фигуры Crab.",
    },
    keys: ["CRAB_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'cup-and-handle': {
    trigger: {
      en: "A cup and handle in the opposite direction confirms a break.",
      ru: "Подтверждается пробой «чашки с ручкой» в противоположную сторону.",
    },
    keys: ["CUPHANDLE_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'diamond': {
    trigger: {
      en: "A Diamond break confirms in the opposite direction.",
      ru: "Подтверждается пробой фигуры Diamond в противоположную сторону.",
    },
    keys: ["DIAMOND_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'double-tap': {
    trigger: {
      en: "An opposite double top or double bottom confirms.",
      ru: "Подтверждается встречная двойная вершина или двойное дно.",
    },
    keys: ["DOUBLETAP_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'dragon': {
    trigger: {
      en: "An opposite Dragon pattern confirms on a line break.",
      ru: "Пробой линии подтверждает встречную фигуру Dragon.",
    },
    keys: ["DRAGON_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'five-zero': {
    trigger: {
      en: "An opposite 5-0 pattern confirms at D.",
      ru: "Подтверждается точка D встречной фигуры «5-0».",
    },
    keys: ["FIVE_ZERO_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'flag': {
    trigger: {
      en: "An opposite flag confirms while the position is open.",
      ru: "Пока позиция открыта, подтверждается встречный флаг.",
    },
    keys: ["FLAG_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'gartley': {
    trigger: {
      en: "A confirmed Gartley pattern points in the opposite direction.",
      ru: "Подтверждается фигура Гартли в противоположную сторону.",
    },
    keys: ["GARTLEY_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'grid': {
    trigger: {
      en: "The market regime flips against the grid, or a volatility shock triggers the exit rule.",
      ru: "Рыночный режим меняется против сетки или срабатывает правило выхода при резком росте волатильности.",
    },
    keys: ["GRID_EXIT_ON_REGIME_FLIP","GRID_EXIT_ON_VOLATILITY_SHOCK"],
    outcome: 'close',
    plot: 'cross',
  },
  'grid-classic': {
    trigger: {
      en: "The range breaks or becomes invalid, a rejection fails, volatility surges, or the holding limit expires.",
      ru: "Цена пробивает диапазон, отбой не подтверждается, диапазон теряет силу, волатильность резко растёт или истекает срок удержания.",
    },
    keys: ["GRIDCLASSIC_FAILED_REJECTION_EXIT_BARS","GRIDCLASSIC_MAX_HOLD_BARS"],
    outcome: 'close',
    plot: 'zone',
  },
  'hyperliquid-consensus': {
    trigger: {
      en: "Enough tracked accounts switch direction or reduce their positions by enough to meet the exit thresholds.",
      ru: "Достаточно отслеживаемых аккаунтов меняют сторону или сокращают позиции до порога выхода.",
    },
    keys: ["HLC_EXIT_ON_OPPOSITE_CONSENSUS","HLC_EXIT_ON_POSITION_REDUCTION","HLC_EXIT_MIN_UNIQUE_WHALES","HLC_EXIT_MIN_NOTIONAL_USD","HLC_EXIT_MIN_DIRECTION_SHARE"],
    outcome: 'close',
    plot: 'context',
  },
  'imbalance-momentum': {
    trigger: {
      en: "Price moves far enough in favor of the position to activate the trailing stop.",
      ru: "Цена проходит достаточно далеко в пользу позиции, чтобы включился скользящий стоп.",
    },
    keys: [],
    outcome: 'protect',
    plot: 'protect',
  },
  'impulse-fade': {
    outcome: 'planned',
    title: { en: 'One hour after the signal', ru: 'Через час после сигнала' },
    chart: {
      closes: [39, 48, 57, 53, 65, 61, 43, 49, 54],
      wicks: { 4: [45, 76] },
      guides: [{ points: [[4, 81], [8, 81]], color: 'violet' }],
      zones: [{ bars: [5, 8], prices: [23, 81] }],
      markers: [
        { bar: 5, en: 'The short opens on the first candle after the signal. Purple marks the stop above the signal high.', ru: 'Шорт открывается на первой свече после сигнала. Фиолетовая линия показывает стоп выше максимума сигнальной свечи.' },
        { bar: 8, en: 'The fourth candle closes without hitting the stop. The strategy exits even though price has started to rebound.', ru: 'Четвёртая свеча закрылась, стоп не сработал. Стратегия закрывает позицию по времени, хотя цена уже отскочила от минимума.' },
      ],
    },
  },
  'intraday-noise-breakout': {
    outcome: 'planned',
    title: { en: 'Midnight UTC', ru: 'Полночь по UTC' },
    chart: {
      closes: [32, 38, 42, 57, 61, 65, 58, 69, 63, 67],
      guides: [
        { points: [[0, 49], [3, 49]], color: 'blue' },
        { points: [[4, 35], [9, 35]], color: 'violet' },
      ],
      markers: [
        { bar: 4, en: 'A long opens at 22:30 UTC after a close above the blue band. The purple line marks the stop.', ru: 'В 22:30 UTC после закрытия выше синей границы открывается лонг. Фиолетовая линия отмечает стоп.' },
        { bar: 9, en: 'The 23:45 candle closes at midnight. The strategy closes the long and waits for a new day’s signal.', ru: 'Свеча, открытая в 23:45, закрывается в полночь. Стратегия закрывает лонг и ждёт нового сигнала на следующие сутки.' },
      ],
    },
  },
  'liquidity-tails': {
    trigger: {
      en: "An enabled rule detects invalidation, an opposite retest, or a retest that would otherwise add to the position.",
      ru: "Включённое правило замечает потерю силы зоны, встречный повторный тест или тест, который обычно добавил бы объём.",
    },
    keys: ["LIQUIDITY_TAILS_EXIT_ON_INVALIDATION","LIQUIDITY_TAILS_EXIT_ON_OPPOSITE_RETEST","LIQUIDITY_TAILS_EXIT_ON_SCALE_IN_RETEST"],
    outcome: 'close',
    plot: 'zone',
  },
  'liquidity-zones': {
    trigger: {
      en: "Price retests an opposite liquidity zone and the detector confirms the reaction.",
      ru: "Цена возвращается к встречной зоне ликвидности, и стратегия подтверждает реакцию.",
    },
    keys: ["LIQUIDITY_ZONES_EXIT_ON_OPPOSITE_RETEST"],
    outcome: 'close',
    plot: 'retest',
  },
  'london-breakout': {
    trigger: {
      en: "The position is still open at 08:00 UTC the following day.",
      ru: "Позиция остаётся открытой к 08:00 UTC следующего дня.",
    },
    keys: [],
    outcome: 'close',
    plot: 'time',
  },
  'ma-strategy': {
    trigger: {
      en: "For an open long, the fast average crosses below the slow one. The short uses the opposite cross if enabled.",
      ru: "При открытом лонге быстрая средняя пересекает медленную сверху вниз. Для шорта работает обратное пересечение, если оно включено.",
    },
    keys: ["MA_EXIT_ON_OPPOSITE_CROSS_LONG","MA_EXIT_ON_OPPOSITE_CROSS_SHORT"],
    outcome: 'close',
    plot: 'cross',
  },
  'market-flush-reversal': {
    trigger: {
      en: "A fresh flush-reversal signal points against the open position.",
      ru: "Новый сигнал разворота после резкого движения рынка направлен против позиции.",
    },
    keys: ["MFR_EXIT_ON_OPPOSITE_SIGNAL"],
    outcome: 'close',
    plot: 'context',
  },
  'range-reclaim': {
    trigger: {
      en: "The holding limit elapses from the signal timestamp before stop or target.",
      ru: "До стопа и цели цена не дошла, а срок удержания с момента сигнала истёк.",
    },
    keys: ["RANGE_RECLAIM_MAX_HOLD_BARS"],
    outcome: 'close',
    plot: 'time',
  },
  'pooled-risk': {
    outcome: 'planned',
    title: { en: 'One slot opens up', ru: 'Освобождается одно место' },
    chart: {
      closes: [54, 61, 70, 66, 72, 81, 77, 84, 89],
      guides: [
        { points: [[3, 48], [8, 48]], color: 'violet' },
        { points: [[3, 90], [8, 90]], color: 'blue' },
      ],
      markers: [
        { bar: 3, en: 'The second cup takes the last slot. Its purple stop and blue target apply only to this contract.', ru: 'Вторая чашка занимает последнее место. Фиолетовый стоп и синяя цель относятся только к этому контракту.' },
        { bar: 8, en: 'Price reaches the target. Once the exit is confirmed, a new signal from either pattern can use the free slot.', ru: 'Цена достигла цели. После подтверждения выхода свободное место может занять новый сигнал любой из двух фигур.' },
      ],
    },
  },
  'relative-rotation': {
    trigger: {
      en: "A confirmed change in a symbol’s relative strength versus Bitcoin points the other way.",
      ru: "Подтверждается смена направления относительной силы инструмента к биткоину.",
    },
    keys: ["RR_EXIT_ON_OPPOSITE_ROTATION"],
    outcome: 'close',
    plot: 'context',
  },
  'reverse-trendline': {
    trigger: {
      en: "Price closes far enough beyond the active line against the expected bounce.",
      ru: "Цена закрывается достаточно далеко за активной линией против ожидаемого отбоя.",
    },
    keys: ["REVERSE_TRENDLINE_FAILED_BOUNCE_EXIT_PCT"],
    outcome: 'close',
    plot: 'line',
  },
  'ridge-m15': {
    outcome: 'planned',
    title: { en: 'A stop on an additional entry', ru: 'Стоп по дополнительному входу' },
    chart: {
      closes: [52, 62, 66, 64, 75, 63, 57, 60, 46, 34],
      guides: [
        { points: [[0, 31], [9, 31]], color: 'violet' },
        { points: [[0, 89], [9, 89]], color: 'blue' },
      ],
      markers: [
        { bar: 2, en: 'The additional long opens after confirmation. The original TradingPatterns stop and target remain in place.', ru: 'После подтверждения открывается дополнительный лонг. Стоп и цель остаются на уровнях исходного сигнала TradingPatterns.' },
        { bar: 9, en: 'Price reverses and hits the purple stop. The smaller risk budget reduced the quantity, leaving the stop at the same price.', ru: 'Цена развернулась и задела фиолетовый стоп. Из-за меньшего лимита риска портфель сократил объём при входе, сохранив цену стопа.' },
      ],
    },
  },
  'session-agent': {
    outcome: 'planned',
    title: { en: 'End of the Tokyo session', ru: 'Конец сессии в Токио' },
    chart: {
      closes: [57, 64, 73, 68, 61, 65, 54, 51, 59, 49],
      guides: [
        { points: [[0, 45], [9, 45]] },
        { points: [[0, 85], [9, 85]], color: 'blue' },
        { points: [[0, 25], [9, 25]], color: 'violet' },
      ],
      markers: [
        { bar: 2, en: 'The long is still open. Price is above the gold entry line but below the blue target.', ru: 'Лонг ещё открыт. Цена выше золотой линии входа, но ниже синей цели.' },
        { bar: 9, en: 'At 15:30 in Tokyo the prototype requests an exit. Neither the target nor the purple stop was hit.', ru: 'В 15:30 по Токио прототип запрашивает закрытие. За сессию цена не дошла ни до цели, ни до фиолетового стопа.' },
      ],
    },
  },
  'shark': {
    trigger: {
      en: "An opposite Shark confirms at C.",
      ru: "Подтверждается точка C встречной фигуры Shark.",
    },
    keys: ["SHARK_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'structure-zones': {
    trigger: {
      en: "The zone detector emits a fresh signal in the opposite direction.",
      ru: "Стратегия подтверждает новый сигнал от ценовой зоны в противоположную сторону.",
    },
    keys: ["STRUCTURE_ZONES_EXIT_ON_OPPOSITE_SIGNAL"],
    outcome: 'close',
    plot: 'zone',
  },
  'sweep-fvg-reversal': {
    outcome: 'planned',
    title: { en: 'Target at twice the initial risk', ru: 'Пример выхода по цели 2R' },
    chart: {
      closes: [36, 39, 47, 43, 54, 69, 63, 71, 78, 84],
      guides: [
        { points: [[1, 39], [9, 39]] },
        { points: [[1, 16], [9, 16]], color: 'violet' },
        { points: [[1, 85], [9, 85]], color: 'blue' },
      ],
      markers: [
        { bar: 1, en: 'The distance from the gold signal price to the purple stop is one unit of risk (1R).', ru: 'Расстояние от цены сигнала на золотой линии до фиолетового стопа принимаем за единицу риска (1R).' },
        { bar: 9, en: 'Price touches the blue target, 2R above the signal. A fill above the signal would leave less distance to this target.', ru: 'Цена касается синей цели на 2R выше сигнала. Если покупка прошла дороже цены сигнала, расстояние до этой цели будет меньше.' },
      ],
    },
  },
  'trading-patterns': {
    trigger: {
      en: "The pattern that opened the position detects its own exit condition. For example, a confirmed opposite Flag can close a Flag position.",
      ru: "Фигура, по которой открылась позиция, проверяет своё правило выхода. Например, подтверждённый встречный флаг может закрыть позицию по флагу.",
    },
    keys: ["FLAG_EXIT_ON_OPPOSITE_PATTERN","HEADSHOULDERS_EXIT_ON_OPPOSITE_PATTERN"],
    outcome: 'close',
    plot: 'opposite',
  },
  'trend-follow': {
    trigger: {
      en: "Price crosses the active trailing-stop level or the engine confirms an opposite trend signal.",
      ru: "Цена пересекает действующий скользящий стоп или подтверждается встречный трендовый сигнал.",
    },
    keys: ["TRENDFOLLOW_EXIT_ON_TRAIL_STOP","TRENDFOLLOW_EXIT_ON_OPPOSITE_SIGNAL"],
    outcome: 'close',
    plot: 'trail',
  },
  'trend-pullback': {
    trigger: {
      en: "The hourly trend no longer supports the position, or the holding limit expires. A crossed stop can also close the position.",
      ru: "Часовой тренд перестаёт поддерживать позицию или истекает срок удержания. Позиция также может закрыться при пересечении стопа.",
    },
    keys: ["TP_MAX_HOLD_HOURS"],
    outcome: 'close',
    plot: 'time',
  },
  'trend-shift': {
    trigger: {
      en: "The band confirms a flip against the position after any required confirmation bars.",
      ru: "Граница тренда подтверждает разворот против позиции после заданного числа свечей.",
    },
    keys: ["TRENDSHIFT_EXIT_ON_OPPOSITE_FLIP","TRENDSHIFT_OPPOSITE_EXIT_CONFIRMATION_BARS"],
    outcome: 'close',
    plot: 'opposite',
  },
  'trendline': {
    trigger: {
      en: "After a break, the price crosses back through the active trendline against the position.",
      ru: "После пробоя цена возвращается за активную линию тренда против позиции.",
    },
    keys: [],
    outcome: 'close',
    plot: 'line',
  },
  'value-area-reclaim': {
    trigger: {
      en: "The maximum holding time expires. A matching position without a tracked entry checkpoint is also closed.",
      ru: "Истекает срок удержания. Стратегия также запрашивает закрытие позиции, если не может восстановить отметку о её входе.",
    },
    keys: ["VAR_MAX_HOLD_BARS"],
    outcome: 'close',
    plot: 'time',
  },
  'volatility-compression-breakout': {
    trigger: {
      en: "A fresh breakout from compression confirms against the current position.",
      ru: "Подтверждается новый пробой после сжатия волатильности против текущей позиции.",
    },
    keys: ["VCB_EXIT_ON_OPPOSITE_BREAKOUT"],
    outcome: 'close',
    plot: 'opposite',
  },
  'volume-divergence': {
    trigger: {
      en: "Price reaches the first profit level while partial take-profit is enabled.",
      ru: "Цена достигает первой цели, когда включена частичная фиксация.",
    },
    keys: ["VOLUME_DIVERGENCE_PARTIAL_EXIT_RATE","VOLUME_DIVERGENCE_PARTIAL_EXIT_R_MULT"],
    outcome: 'partial',
    plot: 'partial',
  },
  'vwap-reversion': {
    trigger: {
      en: "The holding limit expires, the UTC session changes, or a gap appears in the session data.",
      ru: "Истекает срок удержания, меняется сессия UTC или обнаруживается пропуск в данных сессии.",
    },
    keys: ["VWAP_MAX_HOLD_BARS"],
    outcome: 'close',
    plot: 'time',
  },
};
