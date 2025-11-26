import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulação de envio
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div id="contact" className="bg-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-base font-bold text-emerald-600 tracking-wide uppercase mb-2">Contactez-nous</h2>
          <p className="text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl mb-4">
            Nous sommes à votre écoute
          </p>
          <p className="text-xl text-gray-500">
            Une question sur nos traitements ou besoin d'informations supplémentaires ? 
            N'hésitez pas à nous écrire ou à nous rendre visite.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Info & Map Column */}
          <div className="space-y-8 animate-fade-in-up delay-100">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <Phone className="h-5 w-5 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Téléphone</h3>
                <p className="text-gray-600 text-sm mb-1">+509 3000 0000</p>
                <p className="text-gray-600 text-sm">+509 4000 0000</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-1">contact@chatramet.ht</p>
                <p className="text-gray-600 text-sm">support@chatramet.ht</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
               <div className="flex items-start mb-6">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Notre Clinique</h3>
                    <p className="text-gray-600 text-sm">
                      123 Rue de la Santé,<br/>
                      Pétion-Ville, Port-au-Prince,<br/>
                      Haïti
                    </p>
                  </div>
               </div>
               <div className="flex items-start">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Horaires d'ouverture</h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-gray-600">
                        <span>Lundi - Vendredi:</span>
                        <span className="font-medium text-emerald-700">8h00 - 17h00</span>
                        <span>Samedi:</span>
                        <span className="font-medium text-emerald-700">8h00 - 12h00</span>
                        <span>Dimanche:</span>
                        <span className="text-red-500">Fermé</span>
                    </div>
                  </div>
               </div>
            </div>

            {/* Map Embed */}
            <div className="h-64 bg-gray-200 rounded-2xl overflow-hidden shadow-sm border border-gray-200">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60464.67385966453!2d-72.3364966!3d18.5392697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb9e7ac03c42e0d%3A0x6b453e34b150997!2sPort-au-Prince%2C%20Haiti!5e0!3m2!1sen!2sus!4v1709908234567!5m2!1sen!2sus" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={true} 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 title="Google Maps Port-au-Prince"
               ></iframe>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 lg:p-12 animate-fade-in-up delay-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>
            
            {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 animate-bounce">
                        <CheckCircle className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Message Envoyé !</h4>
                    <p className="text-gray-500">Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.</p>
                    <button 
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-emerald-600 font-medium hover:text-emerald-700 underline"
                    >
                        Envoyer un autre message
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 py-3 px-4 border"
                                placeholder="Votre nom"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 py-3 px-4 border"
                                placeholder="votre@email.com"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                        <select 
                            id="subject" 
                            name="subject" 
                            value={formData.subject}
                            onChange={(e: any) => handleChange(e)}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 py-3 px-4 border bg-white"
                        >
                            <option value="">Sélectionnez un sujet</option>
                            <option value="consultation">Question sur les consultations</option>
                            <option value="produits">Question sur les produits</option>
                            <option value="partenariat">Partenariat</option>
                            <option value="autre">Autre</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea 
                            id="message" 
                            name="message" 
                            rows={4} 
                            required
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 py-3 px-4 border"
                            placeholder="Comment pouvons-nous vous aider ?"
                        ></textarea>
                    </div>

                    <button 
                        type="submit" 
                        disabled={status === 'loading'}
                        className="w-full flex items-center justify-center py-4 px-6 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {status === 'loading' ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                                Envoi en cours...
                            </>
                        ) : (
                            <>
                                <Send className="-ml-1 mr-3 h-5 w-5" />
                                Envoyer le Message
                            </>
                        )}
                    </button>
                </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;