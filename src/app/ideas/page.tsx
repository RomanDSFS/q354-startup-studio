'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function IdeasPage() {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen pt-4">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-200 mb-2">
            {t('pages.ideas.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('pages.ideas.description')}
          </p>
        </header>

        <div className="grid gap-8 max-w-4xl">
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.ideas.shareIdeas')}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {t('pages.ideas.shareDescription')}
            </p>
          </section>

          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.ideas.howItWorks')}
            </h2>
            <ul className="text-gray-300 leading-relaxed space-y-2">
              <li>• {t('pages.ideas.howItWorksList.0')}</li>
              <li>• {t('pages.ideas.howItWorksList.1')}</li>
              <li>• {t('pages.ideas.howItWorksList.2')}</li>
              <li>• {t('pages.ideas.howItWorksList.3')}</li>
            </ul>
          </section>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg">
            {t('pages.ideas.callToAction')}
          </p>
        </div>
      </div>
    </div>
  );
}