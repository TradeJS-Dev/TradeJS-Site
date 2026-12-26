export const YANDEX_METRIKA_COUNTER_ID = 107254154;

export type YandexMetrikaGoal =
  | 'copy_npx'
  | 'open_quickstart'
  | 'copy_plugin_install'
  | 'open_backtest'
  | 'open_github';

export function linkGoal(href: string, origin: string) {
  if (!URL.canParse(href)) return;
  const url = new URL(href);
  if (url.origin === 'https://github.com' && /^\/tradejs-dev(?:\/|$)/i.test(url.pathname)) {
    const repo = url.pathname.split('/')[2] || 'organization';
    if (/^[a-z0-9._-]+$/i.test(repo)) {
      return { name: 'open_github' as const, params: { repo: repo.toLowerCase() } };
    }
  }
  if (url.origin === origin && url.pathname === '/marketplace/reports/lightweight-charts.html') {
    return { name: 'open_backtest' as const, params: { component: 'lightweight-charts', format: 'html' } };
  }
}

type YandexMetrika = (
  counterId: number,
  method: 'reachGoal',
  target: YandexMetrikaGoal,
  params?: Record<string, unknown>,
) => void;

export const reachYandexMetrikaGoal = (
  target: YandexMetrikaGoal,
  params?: Record<string, unknown>,
) => {
  if (typeof window === 'undefined') {
    return;
  }

  const ym = (window as Window & { ym?: YandexMetrika }).ym;
  try {
    ym?.(YANDEX_METRIKA_COUNTER_ID, 'reachGoal', target, params);
  } catch {
    // A blocked or broken analytics tag must not change the result of a user action.
  }
};
