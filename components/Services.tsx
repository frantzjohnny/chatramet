import React from 'react';
import { MapPin, Video, Leaf, FlaskConical, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Consultations Présentielles",
      description: "Un examen complet et personnalisé à notre clinique à Port-au-Prince.",
      icon: MapPin,
      color: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
    },
    {
      title: "Téléconsultations",
      description: "Consultez Dr. Maxo depuis le confort de chez vous via Google Meet.",
      icon: Video,
      color: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"
    },
    {
      title: "Médecine Traditionnelle",
      description: "Utilisation de plantes et méthodes ancestrales haïtiennes.",
      icon: Leaf,
      color: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
    },
    {
      title: "Traitements Naturels",
      description: "Préparations sur mesure : sirops, thés, et onguents.",
      icon: FlaskConical,
      color: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white"
    }
  ];

  return (
    <div id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-base font-bold text-emerald-600 tracking-wide uppercase mb-2">Nos Services</h2>
          <p className="text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl mb-4">
            Des soins complets pour votre santé
          </p>
          <p className="text-xl text-gray-500">
            Nous combinons l'expertise clinique avec les bienfaits de la nature pour une guérison durable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`group relative bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-emerald-500 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div>
                  <span className={`inline-flex items-center justify-center p-4 rounded-xl shadow-sm transition-colors duration-300 ${service.color}`}>
                    <service.icon className="h-8 w-8" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    <a href="#" className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      {service.title}
                    </a>
                  </h3>
                  <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span
                  className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-emerald-400 transition-colors"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default Services;