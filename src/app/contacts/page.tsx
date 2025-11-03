'use client';

import { useLocale } from '@/i18n/LocaleContext';

export default function ContactsPage() {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen pt-4">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-200 mb-2">
            {t('pages.contacts.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('pages.contacts.description')}
          </p>
        </header>

        <div className="grid gap-8 max-w-4xl">

          {/* Секция для разных типов запросов */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-6">
              {t('pages.contacts.contactReasons') || 'How Can We Help?'}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">
                  {t('pages.contacts.ideas') || 'Project Ideas'}
                </h3>
                <p className="text-gray-300 text-sm">
                  {t('pages.contacts.ideasDescription') || 'Have an innovative idea? Let\'s discuss how we can bring it to life together.'}
                </p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">
                  {t('pages.contacts.collaboration') || 'Collaboration'}
                </h3>
                <p className="text-gray-300 text-sm">
                  {t('pages.contacts.collaborationDescription') || 'Interested in joining our team or becoming a technology partner?'}
                </p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">
                  {t('pages.contacts.investment') || 'Investment'}
                </h3>
                <p className="text-gray-300 text-sm">
                  {t('pages.contacts.investmentDescription') || 'Looking to invest in innovative startups and technologies?'}
                </p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">
                  {t('pages.contacts.support') || 'Technical Support'}
                </h3>
                <p className="text-gray-300 text-sm">
                  {t('pages.contacts.supportDescription') || 'Need help with our products or have technical questions?'}
                </p>
              </div>
            </div>
          </section>

          {/* Секция контактной информации */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-6">
              {t('pages.contacts.getInTouch') || 'Get In Touch'}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-sm">📧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-1">
                    {t('pages.contacts.email') || 'Email'}
                  </h3>
                  <a 
                    href="mailto:hello@Q354studio.com" 
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    hello@Q354studio.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-sm">💬</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-1">
                    {t('pages.contacts.telegram') || 'Telegram'}
                  </h3>
                  <a 
                    href="https://t.me/Q354studio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    @Q354studio
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-sm">🌐</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-1">
                    {t('pages.contacts.github') || 'GitHub'}
                  </h3>
                  <a 
                    href="https://github.com/Q354studio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    github.com/Q354studio
                  </a>
                </div>
              </div>
            </div>
          </section>

        

          {/* Секция времени ответа */}
          <section className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">
              {t('pages.contacts.responseTime') || 'Response Time'}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {t('pages.contacts.responseDescription') || 'We typically respond to all inquiries within 24 hours. For urgent matters, please use Telegram for faster communication.'}
            </p>
          </section>
        </div>

        {/* <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg">
            {t('pages.contacts.footer') || 'Let\'s create something amazing together!'}
          </p>
        </div> */}
      </div>
    </div>
  );
}