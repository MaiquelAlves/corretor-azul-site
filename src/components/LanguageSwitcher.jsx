import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <div className="flex gap-2">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`rounded px-2 text-sm font-semibold transition
                      ${current === code ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
