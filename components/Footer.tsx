import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
    onAdminClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <h2 className="text-2xl font-bold text-emerald-500">CHATRAMET</h2>
            <p className="text-gray-400 text-sm">
              Dr. Maxo Noel dédie sa vie à la médecine traditionnelle haïtienne, offrant guérison et réconfort à travers des remèdes naturels et éprouvés.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-emerald-400">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Services</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href="#appointment" className="text-base text-gray-300 hover:text-white">
                      Consultation Présentielle
                    </a>
                  </li>
                  <li>
                    <a href="#appointment" className="text-base text-gray-300 hover:text-white">
                      Téléconsultation
                    </a>
                  </li>
                  <li>
                    <a href="#products" className="text-base text-gray-300 hover:text-white">
                      Produits Naturels
                    </a>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Contact</h3>
                <ul className="mt-4 space-y-4">
                  <li className="flex items-start">
                    <MapPin className="h-5 w-5 text-emerald-500 mr-2" />
                    <span className="text-base text-gray-300">Port-au-Prince, Haïti</span>
                  </li>
                  <li className="flex items-center">
                    <Phone className="h-5 w-5 text-emerald-500 mr-2" />
                    <span className="text-base text-gray-300">+509 3000 0000</span>
                  </li>
                  <li className="flex items-center">
                    <Mail className="h-5 w-5 text-emerald-500 mr-2" />
                    <span className="text-base text-gray-300">contact@chatramet.ht</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-base text-gray-400">
              &copy; 2025 CHATRAMET. Tous droits réservés.
            </p>
            <p className="text-xs text-emerald-500/80 mt-1 font-medium tracking-wide">
              Développé par Johnny Frantz T Rene
            </p>
          </div>
          <button 
            onClick={onAdminClick}
            className="text-xs text-gray-700 hover:text-gray-500 transition-colors bg-gray-800 px-3 py-1 rounded border border-gray-700"
          >
            Accès Admin
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;