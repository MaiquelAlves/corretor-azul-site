import { useTranslation } from 'react-i18next';

export default function ServiceCard({ id, icon, isOpen, toggle }) {
  const { t } = useTranslation();

  return (
    <div
      onClick={() => toggle(id)}
      className="cursor-pointer rounded-xl border border-blue-100
                 bg-blue-50 p-6 shadow transition hover:bg-blue-100"
    >
      {/* Ícone + título na mesma linha */}
      <div className="mb-2 flex items-center gap-2">
        {/* ícone */}
        {icon}

        {/* título */}
        <h3 className="text-xl font-bold">
          {t(`services.card${id}Title`)}
        </h3>
      </div>

      {/* resumo */}
      <p className="text-gray-700">
        {t(`services.card${id}Summary`)}
      </p>

      {/* detalhes (expansível) */}
      {isOpen && (
        <p className="mt-4 text-sm text-gray-600">
          {t(`services.card${id}Details`)}
        </p>
      )}
    </div>
  );
}
