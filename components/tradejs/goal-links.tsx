'use client';

import { useEffect } from 'react';
import { linkGoal, reachYandexMetrikaGoal } from '@/lib/yandex-metrika';
import { useLocale } from './locale-provider';

// The same destinations appear in the header, Markdown, dialogs and package cards.
export function GoalLinks() {
  const { locale } = useLocale();
  useEffect(() => {
    function track(event: MouseEvent) {
      if (event.defaultPrevented || (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0)) return;
      const link = event.target instanceof Element && event.target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('download')) return;
      const goal = linkGoal(link.href, window.location.origin);
      if (goal) reachYandexMetrikaGoal(goal.name, { ...goal.params, locale });
    }
    document.addEventListener('click', track);
    document.addEventListener('auxclick', track);
    return () => {
      document.removeEventListener('click', track);
      document.removeEventListener('auxclick', track);
    };
  }, [locale]);
  return null;
}
