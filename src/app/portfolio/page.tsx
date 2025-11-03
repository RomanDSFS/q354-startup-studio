'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function PortfolioPage() {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen pt-4">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-200 mb-2">
            {t('pages.portfolio.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('pages.portfolio.description')}
          </p>
        </header>

        <div className="grid gap-8 max-w-4xl">
          {/* Секция текущих проектов */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.portfolio.currentProjects') || 'Current Projects'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              {t('pages.portfolio.currentDescription') || 'Explore our ongoing initiatives that are shaping the future of technology and innovation.'}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded p-4">
                <h3 className="font-semibold text-gray-200 mb-2">Project Alpha</h3>
                <p className="text-gray-300 text-sm">AI-powered analytics platform</p>
              </div>
              <div className="bg-gray-700 rounded p-4">
                <h3 className="font-semibold text-gray-200 mb-2">Project Beta</h3>
                <p className="text-gray-300 text-sm">Blockchain supply chain solution</p>
              </div>
            </div>
          </section>

          {/* Секция завершенных проектов */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.portfolio.completedProjects') || 'Completed Projects'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              {t('pages.portfolio.completedDescription') || 'Successful projects that have made a significant impact in their respective industries.'}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded p-4">
                <h3 className="font-semibold text-gray-200 mb-2">EcoTrack</h3>
                <p className="text-gray-300 text-sm">Environmental monitoring system</p>
              </div>
              <div className="bg-gray-700 rounded p-4">
                <h3 className="font-semibold text-gray-200 mb-2">HealthSync</h3>
                <p className="text-gray-300 text-sm">Telemedicine platform</p>
              </div>
            </div>
          </section>

          {/* Секция статистики */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.portfolio.achievements') || 'Our Achievements'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-400">15+</div>
                <div className="text-gray-300 text-sm">{t('pages.portfolio.projectsCompleted') || 'Projects Completed'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">5</div>
                <div className="text-gray-300 text-sm">{t('pages.portfolio.activeProjects') || 'Active Projects'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">3</div>
                <div className="text-gray-300 text-sm">{t('pages.portfolio.industries') || 'Industries'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">2</div>
                <div className="text-gray-300 text-sm">{t('pages.portfolio.awards') || 'Awards'}</div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-12 text-center">
          {/* <p className="text-gray-400 text-lg">
            {t('pages.portfolio.footer') || 'Every project is a step toward innovation and excellence.'}
          </p> */}
        </div>
      </div>
    </div>
  );
}