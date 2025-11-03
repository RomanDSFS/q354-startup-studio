'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function InvestorsPage() {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen pt-4">
      <div className="container mx-auto px-4 py-12">
        {/* Заголовок страницы */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-200 mb-2">
            {t('pages.investors.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('pages.investors.description')}
          </p>
        </header>

        {/* Основной контент */}
        <div className="grid gap-8 max-w-4xl">
          {/* Секция "Why invest with us?" */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-200 mb-2">
              {t('pages.investors.whyInvest.title')}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {t('pages.investors.whyInvest.description')}
            </p>
          </section>

          {/* Секция "Our approach" */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-200 mb-2">
              {t('pages.investors.approach.title')}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {t('pages.investors.approach.description')}
            </p>
          </section>

          {/* Секция "Contact" */}
          {/* <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-200 mb-2">
              {t('pages.investors.contact.title')}
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              {t('pages.investors.contact.description')}
            </p>
            <a 
              href={`mailto:${t('pages.investors.contact.email')}`}
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              {t('pages.investors.contact.email')}
            </a>
          </section> */}
        </div>

        {/* Футер
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            {t('pages.investors.footer')}
          </p>
        </div> */}
      </div>
    </div>
  );
}