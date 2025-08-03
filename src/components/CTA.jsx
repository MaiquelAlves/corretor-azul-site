import { useTranslation } from 'react-i18next';

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section
      id="contact"
      className="bg-blue-600 py-16 text-center text-white"
    >
      <div className="mx-auto max-w-3xl px-6">
        <h3 className="mb-4 text-3xl font-bold">{t('cta.title')}</h3>
        <p className="mb-8 text-lg">{t('cta.desc')}</p>

        <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
          {/* WhatsApp */}
          <a
            href="https://wa.me/5551999967574"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-xs flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-100"
          >
            {t('cta.whatsapp')}
          </a>

          {/* E‑mail */}
          <a
            href="mailto:contato@corretorazul.com"
            className="w-full max-w-xs flex items-center justify-center gap-2 rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-blue-600"
          >
            {t('cta.email')}
          </a>
        </div>
      </div>
    </section>
  );
}
