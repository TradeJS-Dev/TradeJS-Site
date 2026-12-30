'use client';

import { Github, Twitter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from './locale-provider';

const GITHUB_REPO_URL = 'https://github.com/tradejs-dev/tradejs';
const X_ACCOUNT_URL = 'https://x.com/tradejsdev';
const TELEGRAM_CONTACT_URL = 'https://t.me/aleksnick';

export function Footer() {
  const { locale, t, toggleLocale } = useLocale();

  const docsUrl =
    locale === 'ru'
      ? 'https://docs.tradejs.dev/ru/'
      : 'https://docs.tradejs.dev/';
  const licensingUrl =
    locale === 'ru'
      ? 'https://docs.tradejs.dev/ru/introduction/licensing'
      : 'https://docs.tradejs.dev/introduction/licensing';

  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo + description */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <Image src="/tradejs-mark.svg" alt="" width={28} height={28} />
              <span className="text-foreground font-bold text-base tracking-tight">
                Trade<span className="text-primary">JS</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
              {t.footer.description}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://app.tradejs.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.app}
            </a>
            <a
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.docs}
            </a>
            <Link
              href="/marketplace"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Marketplace
            </Link>
            <a
              href={licensingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.licensing}
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={15} />
              <span>{t.footer.github}</span>
            </a>
            <a
              href={X_ACCOUNT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Twitter size={15} />
              <span>{t.footer.x}</span>
            </a>
            <a
              href={TELEGRAM_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.footer.contact}
            </a>
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label={`Switch language to ${locale === 'en' ? 'Russian' : 'English'}`}
            >
              <span className={locale === 'en' ? 'text-foreground' : ''}>
                EN
              </span>
              <span className="text-border">/</span>
              <span className={locale === 'ru' ? 'text-foreground' : ''}>
                RU
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="mx-auto mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t.footer.notice}{' '}
            <Link href="/risks" className="whitespace-nowrap font-medium text-primary underline underline-offset-4 hover:text-accent-hover">
              {t.footer.risks}
            </Link>
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} TradeJS. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
