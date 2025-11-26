import React from 'react';
import { Calendar, MessageCircle, ShieldCheck, Star } from 'lucide-react';

interface HeroProps {
  onOpenAppointment: () => void;
  onOpenChat: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAppointment, onOpenChat }) => {
  return (
    <div id="home" className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 overflow-hidden min-h-[90vh] flex items-center pt-20 pb-12 md:pt-0 md:pb-0">

      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-500 opacity-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-500 opacity-10 blur-3xl"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')] opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 h-full">

          {/* Text Content - Left Side */}
          <div className="lg:w-1/2 z-10 flex flex-col justify-center text-center lg:text-left pt-8 lg:pt-0">
            <div className="flex items-center justify-center lg:justify-start space-x-2 mb-6 animate-fade-in-up">
              <span className="bg-emerald-500/20 text-emerald-100 border border-emerald-400/30 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm flex items-center">
                <Star className="w-3 h-3 mr-1 text-yellow-400 fill-yellow-400" />
                Médecine Traditionnelle & Moderne
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6 leading-tight animate-fade-in-up delay-100 drop-shadow-lg">
              Votre santé au cœur de <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">nos priorités</span>
            </h1>

            <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto lg:mx-0 animate-fade-in-up delay-200 leading-relaxed font-light opacity-90">
              Dr. Maxo Noel combine la sagesse ancestrale haïtienne avec les diagnostics modernes.
              Consultez un expert qui comprend votre corps, votre esprit et votre culture.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
              <button
                onClick={onOpenAppointment}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-emerald-500 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600 hover:bg-emerald-400 shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-1"
              >
                <Calendar className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                Prendre Rendez-vous
                <div className="absolute -inset-3 rounded-xl bg-emerald-400 opacity-20 group-hover:opacity-40 blur-lg transition-opacity duration-200" />
              </button>

              <button
                onClick={onOpenChat}
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-base font-medium rounded-xl text-white hover:bg-white/10 md:text-lg transition-all backdrop-blur-sm hover:border-white/40 shadow-sm"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Parler à l'assistant
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up delay-500 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start bg-white/5 backdrop-blur-sm p-3 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                <ShieldCheck className="h-5 w-5 text-emerald-300 mr-2" />
                <span className="text-xs md:text-sm font-medium text-white">100% Confidentiel</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start bg-white/5 backdrop-blur-sm p-3 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                <ShieldCheck className="h-5 w-5 text-emerald-300 mr-2" />
                <span className="text-xs md:text-sm font-medium text-white">Produits Naturels</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start bg-white/5 backdrop-blur-sm p-3 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                <ShieldCheck className="h-5 w-5 text-emerald-300 mr-2" />
                <span className="text-xs md:text-sm font-medium text-white">Expertise Locale</span>
              </div>
            </div>
          </div>

          {/* Image Content - Right Side */}
          <div className="lg:w-1/2 relative flex justify-center lg:justify-end items-end h-[400px] lg:h-[650px] mt-8 lg:mt-0 animate-fade-in-up delay-300">
            {/* Glow Effect behind image */}
            <div className="absolute top-1/2 left-1/2 lg:left-auto lg:right-20 -translate-x-1/2 lg:translate-x-0 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-emerald-400/20 rounded-full blur-[80px]"></div>

            {/* The Doctor Image */}
            <img
              src="/hero-doctor.jpg"
              alt="Médecin spécialiste CHATRAMET"
              className="relative z-10 h-full w-auto object-contain drop-shadow-2xl mask-image-gradient hover:scale-[1.02] transition-transform duration-500"
              style={{
                borderRadius: '20px',
                clipPath: 'inset(0 round 20px)',
                maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
              }}
            />

            {/* Floating Info Card */}
            <div className="absolute bottom-10 left-4 lg:left-10 z-20 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-emerald-100 max-w-xs animate-float hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <Star className="h-5 w-5 text-emerald-600 fill-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Satisfaction</p>
                  <p className="text-emerald-800 font-bold text-sm">Plus de 5000 patients guéris</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;