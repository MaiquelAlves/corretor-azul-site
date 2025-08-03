import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();          // usa o namespace padrão

  return (
    <section id="home" className="bg-blue-50 p-12 text-center">
      <h1 className="mb-4 text-4xl font-extrabold text-blue-800">
        {t('hero.title')}
      </h1>

      <p className="mb-8 text-gray-700">
        {t('hero.subtitle')}
      </p>

      <a
        href="#services"
        className="rounded bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        {t('hero.cta')}
      </a>
    </section>
  );
}
