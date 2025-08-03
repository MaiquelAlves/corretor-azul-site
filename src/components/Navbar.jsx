import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../assets/logotipo.png';          // caminho relativo ao componente

export default function Navbar() {
  const { t } = useTranslation();

  return (
    <nav className="flex items-center justify-between px-6 py-2">
      {/* logo + nome */}
      <div className="flex items-center gap-2">
        <img
          src={logo}
          alt="Corretor Azul logo"
          className="h-14 w-auto object-contain"    // altura ~40 px; ajustável
        />
        <span className="text-lg font-bold text-blue-700">Corretor Azul</span>
      </div>

      {/* links */}
      <ul className="hidden sm:flex items-center gap-6 text-gray-700">
        <li><a href="#home">{t('nav.home')}</a></li>
        <li><a href="#services">{t('nav.services')}</a></li>
        <li><a href="#contact">{t('nav.contact')}</a></li>
      </ul>

      {/* seletor de idioma */}
      <LanguageSwitcher />
    </nav>
  );
}
