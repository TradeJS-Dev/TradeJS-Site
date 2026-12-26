'use client';

import { ArrowUpRight } from 'lucide-react';
import { installCommand, type CatalogItem } from '@/lib/marketplace';
import { useLocale } from './locale-provider';
import { MarketplaceCodeBlock } from './marketplace-code-block';

const installHelp = {
  en: 'If the package is missing, install it from your project directory.',
  ru: 'Если пакет ещё не установлен, выполните команду в папке проекта.',
};

const indicatorHelp = {
  en: 'Install the plugin in your project. The indicator requires a TradeJS build with indicatorInputs and the indicator series route.',
  ru: 'Установите плагин в папке проекта. Для индикатора нужна сборка TradeJS с поддержкой indicatorInputs и загрузки ряда для графика.',
};

const sourceHelp = {
  en: 'Build the plugin with Node.js 24 and Yarn 4, then install the archive in your project. You need PostgreSQL and a TradeJS build with dataProviders support.',
  ru: 'Соберите плагин с помощью Node.js 24 и Yarn 4 и установите архив в проект. Нужны PostgreSQL и сборка TradeJS с поддержкой dataProviders.',
};

const strategySourceHelp = {
  en: 'Build the strategy from its GitHub repository with Node.js 24 and Yarn 4 before registering it in your project.',
  ru: 'Перед подключением к проекту соберите стратегию из репозитория GitHub с помощью Node.js 24 и Yarn 4.',
};

export function MarketplaceConfig({ item, published }: { item: CatalogItem; published: boolean }) {
  const { locale } = useLocale();
  const isStrategy = item.category === 'strategies';

  return (
    <div className="grid min-w-0 gap-4">
      {item.repository && !published ? (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">{(isStrategy ? strategySourceHelp : sourceHelp)[locale]}</p>
          <a
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            href={locale === 'ru' && !isStrategy ? `${item.repository}/blob/main/README.ru.md` : `${item.repository}#readme`}
          >
            {locale === 'ru' ? 'Инструкция по сборке на GitHub' : 'Build instructions on GitHub'}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      ) : (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">
            {(item.id === 'predictasiax' ? indicatorHelp : installHelp)[locale]}
          </p>
          <MarketplaceCodeBlock title="npm" code={installCommand(item)} kind="install" packageName={item.packageName} />
        </div>
      )}
      <MarketplaceCodeBlock title={item.viewer ? 'Terminal' : 'tradejs.config.ts'} code={item.config} kind={item.viewer ? 'code' : 'config'} />
    </div>
  );
}
