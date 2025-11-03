// src/app/HomePageClient.tsx
'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function HomePageClient() {
  const { t } = useLocale();
  return (
    
    <div className="container mx-auto px-4 py-12">
      <div className="bg-blue-900/80 text-white py-2 px-4 text-bold text-center mt-6">
      <p>{t('common.conceptPrototype')}</p>
      </div>
      <h1 className="text-3xl font-bold mt-6">{t('common.studioName')}</h1>
      <p className="mt-6">{t('pages.homePage')}</p>
    </div>
  );
}