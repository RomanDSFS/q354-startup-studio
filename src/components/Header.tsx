'use client';

import Link from 'next/link';
import { useLocale } from '@/i18n/LocaleContext';
import { useState } from 'react';

const navItems = [
  { key: 'nav.investors', href: '/investors' },
  { key: 'nav.portfolio', href: '/portfolio' },
  { key: 'nav.projects', href: '/projects' },
  { key: 'nav.ideas', href: '/ideas' },
  { key: 'nav.contacts', href: '/contacts' },
];

export function Header() {
  const { t, locale, setLocale } = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLocale(locale === 'ru' ? 'en' : 'ru');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="border-b bg-gray-900 w-full fixed top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Логотип + Название — ссылка на главную */}
        <Link href="/" className="flex items-center gap-1 hover:text-gray-400 transition">
          <img
            src="/logo.png"
            alt="Q354 Logo"
            className="h-14 w-auto" // Настрой размер по желанию: h-8 = 32px, h-10 = 40px и т.д.
          />
          <span className="text-xl font-bold">{t('common.studioName')}</span>
        </Link>

        {/* Десктопная навигация - скрывается на мобильных */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-gray-200 font-semibold hover:bg-gray-600 px-2 py-1 rounded transition whitespace-nowrap"
            >
              {t(item.key)}
            </Link>
          ))}
          <button
            onClick={toggleLanguage}
            className="font-bold text-blue-700 hover:bg-blue-600 hover:text-gray-200 px-2 py-1 rounded transition whitespace-nowrap"
          >
            {t('common.languageSwitch')}
          </button>
        </nav>

        {/* Кнопка меню для мобильных */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col space-y-1 p-2 rounded hover:bg-gray-700 transition"
          aria-label="Toggle menu"
        >
          <span className="w-6 h-0.5 bg-gray-200"></span>
          <span className="w-6 h-0.5 bg-gray-200"></span>
          <span className="w-6 h-0.5 bg-gray-200"></span>
        </button>

        {/* Мобильное меню (трей) */}
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={toggleMenu}
            />
            
            {/* Мобильное меню */}
            <nav className="fixed top-16 right-0 left-0 bg-gray-900 border-t border-gray-700 shadow-lg z-50 md:hidden">
              <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="text-gray-200 hover:bg-gray-600 px-4 py-3 rounded transition text-center"
                    onClick={toggleMenu}
                  >
                    {t(item.key)}
                  </Link>
                ))}
                <button
                  onClick={() => {
                    toggleLanguage();
                    toggleMenu();
                  }}
                  className="font-bold text-blue-700 hover:bg-blue-600 hover:text-gray-200 px-4 py-3 rounded transition"
                >
                  {t('common.languageSwitch')}
                </button>
              </div>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}