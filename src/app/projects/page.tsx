'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function ProjectsPage() {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen pt-4">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-200 mb-2">
            {t('pages.projects.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('pages.projects.description')}
          </p>
        </header>

        <div className="grid gap-8 max-w-4xl">
          {/* Секция активных разработок */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.projects.activeDevelopment') || 'Active Development'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              {t('pages.projects.activeDescription') || 'Projects currently in active development phase with our dedicated teams.'}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-blue-500">
                <h3 className="font-semibold text-gray-200 mb-2">NeuralCore AI</h3>
                <p className="text-gray-300 text-sm mb-3">Machine learning platform for business automation</p>
                <div className="flex items-center text-xs text-gray-400">
                  <span className="bg-blue-500 text-white px-2 py-1 rounded">In Progress</span>
                  <span className="ml-auto">70%</span>
                </div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-green-500">
                <h3 className="font-semibold text-gray-200 mb-2">QuantumPay</h3>
                <p className="text-gray-300 text-sm mb-3">Secure payment processing system</p>
                <div className="flex items-center text-xs text-gray-400">
                  <span className="bg-green-500 text-white px-2 py-1 rounded">Testing</span>
                  <span className="ml-auto">80%</span>
                </div>
              </div>
            </div>
          </section>

          {/* Секция прототипов */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.projects.prototypes') || 'Prototypes'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              {t('pages.projects.prototypesDescription') || 'Early-stage prototypes and proof-of-concept projects.'}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-yellow-500">
                <h3 className="font-semibold text-gray-200 mb-2">VR Classroom</h3>
                <p className="text-gray-300 text-sm mb-3">Immersive educational experiences</p>
                <div className="text-xs text-yellow-400">Concept Phase</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-purple-500">
                <h3 className="font-semibold text-gray-200 mb-2">EcoSensor Net</h3>
                <p className="text-gray-300 text-sm mb-3">IoT environmental monitoring</p>
                <div className="text-xs text-purple-400">Prototyping</div>
              </div>
            </div>
          </section>

          {/* Секция MVP */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.projects.mvp') || 'MVP Projects'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              {t('pages.projects.mvpDescription') || 'Minimum Viable Products ready for market validation.'}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-orange-500">
                <h3 className="font-semibold text-gray-200 mb-2">TaskFlow Pro</h3>
                <p className="text-gray-300 text-sm mb-3">Project management automation</p>
                <div className="flex items-center text-xs text-gray-400">
                  <span className="bg-orange-500 text-white px-2 py-1 rounded">MVP Ready</span>
                  <span className="ml-auto">Beta Testing</span>
                </div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 border-l-4 border-red-500">
                <h3 className="font-semibold text-gray-200 mb-2">HealthTrack+</h3>
                <p className="text-gray-300 text-sm mb-3">Personal health monitoring app</p>
                <div className="flex items-center text-xs text-gray-400">
                  <span className="bg-red-500 text-white px-2 py-1 rounded">User Testing</span>
                  <span className="ml-auto">Collecting Feedback</span>
                </div>
              </div>
            </div>
          </section>

          {/* Секция технологий */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.projects.technologies') || 'Technologies We Use'}
            </h2>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-sm">React/Next.js</span>
              <span className="bg-green-600 text-white px-3 py-1 rounded text-sm">Node.js</span>
              <span className="bg-purple-600 text-white px-3 py-1 rounded text-sm">Python</span>
              <span className="bg-yellow-600 text-white px-3 py-1 rounded text-sm">TypeScript</span>
              <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">AWS</span>
              <span className="bg-indigo-600 text-white px-3 py-1 rounded text-sm">Docker</span>
              <span className="bg-teal-600 text-white px-3 py-1 rounded text-sm">MongoDB</span>
              <span className="bg-gray-600 text-white px-3 py-1 rounded text-sm">PostgreSQL</span>
            </div>
          </section>
        </div>

        {/* <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg">
            {t('pages.projects.footer') || 'Innovating today for a better tomorrow.'}
          </p>
        </div> */}
      </div>
    </div>
  );
}