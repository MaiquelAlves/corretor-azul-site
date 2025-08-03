import { useState } from 'react';
import ServiceCard from './ServiceCard';
import { servicesData } from './servicesData';
import { useTranslation } from 'react-i18next';

export default function Services() {
  const [openId, setOpenId] = useState(null);
  const { t } = useTranslation();

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="services" className="py-16">
      <h2 className="mb-10 text-center text-2xl font-bold">
        {t('nav.services')} {/* reutiliza a mesma chave do menu */}
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {servicesData.map((item) => (
          <ServiceCard
            key={item.id}
            id={item.id}
            icon={item.icon}  
            isOpen={openId === item.id}
            toggle={toggle}
          />
        ))}
      </div>
    </section>
  );
}
