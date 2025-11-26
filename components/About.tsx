import React from 'react';
import { Award, Users, Clock, Leaf } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div id="about" className="py-20 bg-emerald-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="mb-12 lg:mb-0 animate-fade-in-up">
            <div className="flex items-center space-x-2 mb-4">
              <span className="h-px w-8 bg-emerald-600"></span>
              <span className="text-emerald-600 font-semibold tracking-wide uppercase text-sm">À propos de nous</span>
            </div>
            
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6 leading-tight">
              Une approche holistique de <br/>
              <span className="text-emerald-600">votre bien-être</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Fondée par le Dr. Maxo Noel, la Clinique CHATRAMET est un sanctuaire où la sagesse de la médecine traditionnelle haïtienne rencontre la précision des diagnostics modernes.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nous croyons que la guérison ne se limite pas à traiter les symptômes, mais à restaurer l'équilibre entre le corps, l'esprit et la nature. Nos traitements utilisent des ingrédients 100% naturels, cultivés localement et préparés avec soin.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-md text-emerald-600">
                    <Award className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-bold text-gray-900">Expertise</h4>
                  <p className="mt-1 text-sm text-gray-500">15+ ans d'expérience</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-md text-emerald-600">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-bold text-gray-900">Confiance</h4>
                  <p className="mt-1 text-sm text-gray-500">5000+ patients aidés</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-md text-emerald-600">
                    <Leaf className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-bold text-gray-900">Naturel</h4>
                  <p className="mt-1 text-sm text-gray-500">Produits 100% Bio</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-md text-emerald-600">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-bold text-gray-900">Disponibilité</h4>
                  <p className="mt-1 text-sm text-gray-500">Support continu</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative animate-fade-in-up delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
                alt="Clinique Naturelle" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white">
                <p className="text-sm font-medium uppercase tracking-wider mb-2 text-emerald-300">Notre Philosophie</p>
                <p className="text-xl font-serif italic">"La nature possède toutes les clés de notre guérison, il suffit de savoir les utiliser."</p>
                <p className="mt-2 text-sm font-bold">— Dr. Maxo Noel</p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl hidden md:block animate-float">
                <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-full">
                        <Leaf className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Qualité Garantie</p>
                        <p className="text-emerald-700 font-bold">Médecine Haïtienne</p>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;