import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10" id="footer">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h4 className="text-xl font-semibold">Corretor Azul</h4>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Corretor Azul. Todos os direitos reservados.</p>
        </div>

        <div className="flex gap-6 items-center">
          {/* WhatsApp */}
          <a
            href="https://wa.me/5551999967574"  // substitua pelo seu número real
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition"
            title="WhatsApp"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.52 3.48A11.92 11.92 0 0012 0C5.37 0 .03 5.34.03 11.97a11.86 11.86 0 001.7 6.14L0 24l6.14-1.71a11.92 11.92 0 005.83 1.49h.01c6.63 0 12-5.37 12-12a11.93 11.93 0 00-3.46-8.3z" />
            </svg>
          </a>

          {/* Site */}
          <a
            href="https://www.corretorazul.com"  // substitua pelo seu domínio real
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
            title="Site"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 17.93V18h-2v1.93A8.001 8.001 0 014 12H2a10 10 0 0011 9.93zM12 4a8 8 0 017.94 7H18v2h1.93A8.001 8.001 0 0112 20a8 8 0 010-16z" />
            </svg>
          </a>

          {/* E-mail */}
          <a
            href="mailto:contato@corretorazul.com"
            className="hover:text-yellow-300 transition"
            title="E-mail"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2 4a2 2 0 00-2 2v12a2 2 0 002 2h20a2 2 0 002-2V6a2 2 0 00-2-2H2zm0 2h20v.01L12 13 2 6.01V6zm0 2.236l8.803 5.868a1 1 0 001.179 0L22 8.236V18H2V8.236z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
