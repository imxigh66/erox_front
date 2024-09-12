import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(HttpBackend) // Для загрузки переводов
  .use(LanguageDetector) // Для автоматического определения языка
  .use(initReactI18next) // Передача экземпляра i18next в React
  .init({
    fallbackLng: 'en', // Язык по умолчанию
    debug: true, // Включение отладочных сообщений
    interpolation: {
      escapeValue: false, // React уже экранирует значения
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json', // Путь к файлам перевода
    },
  });

export default i18n;
