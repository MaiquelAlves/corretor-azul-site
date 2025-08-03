import React from 'react';

const testimonials = [
  {
    name: 'André Souza',
    feedback: 'Excelente atendimento! Comprei meu apartamento com total segurança.',
    location: 'Porto Alegre, RS',
  },
  {
    name: 'Simone Torres',
    feedback: 'A equipe do Corretor Azul administrou meu imóvel com muita seriedade.',
    location: 'Canoas, RS',
  },
  {
    name: 'Ricardo Peña',
    feedback: 'Usé el servicio de LATAM del corredor azul. ¡Lo recomiendo!',
    location: 'Buenos Aires, AR',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-100 py-20" id="depoimentos">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-12">Depoimentos</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 text-left hover:shadow-lg transition"
            >
              <p className="text-gray-700 italic">"{item.feedback}"</p>
              <div className="mt-4 border-t pt-4">
                <p className="font-semibold text-blue-700">{item.name}</p>
                <p className="text-sm text-gray-500">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
