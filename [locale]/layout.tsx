import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';
import tgMessages from '../../messages/tg.json';

const locales = ['en', 'ru', 'tg'] as const;
type Locale = (typeof locales)[number];

const messagesMap = {
  en: enMessages,
  ru: ruMessages,
  tg: tgMessages,
};

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = messagesMap[locale as Locale];

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
