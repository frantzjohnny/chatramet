import React, { useState } from 'react';
import { AppointmentType } from '../types';
import { Calendar, Video, MapPin, Loader2, X, CreditCard, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../utils';

interface AppointmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
}

const AppointmentModal: React.FC<AppointmentFormProps> = ({ isOpen, onClose, onSubmit }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Form, 2: Checkout/Review, 3: Success
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    type: 'presential' as AppointmentType,
    reason: ''
  });

  const CONSULTATION_PRICE = 2500; // 2500 HTG

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (type: AppointmentType) => {
    setFormData(prev => ({ ...prev, type }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleFinalSubmit = async () => {
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setStep(3);
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      type: 'presential',
      reason: ''
    });
    onClose();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Backdrop */}
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={handleClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          
          {/* Header */}
          <div className="bg-emerald-600 px-4 py-3 sm:px-6 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-medium text-white" id="modal-title">
              {step === 1 && "Prendre Rendez-vous"}
              {step === 2 && "Confirmation & Paiement"}
              {step === 3 && "Rendez-vous Confirmé"}
            </h3>
            <button onClick={handleClose} className="text-emerald-100 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            
            {/* STEP 1: FORM */}
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-md mb-4 border border-emerald-100">
                    <p className="text-sm text-emerald-800 flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Les consultations sont de 30 minutes. Prix: <span className="font-bold ml-1">{formatCurrency(CONSULTATION_PRICE)}</span>
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Prénom</label>
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Nom</label>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                        <input type="tel" name="phone" required placeholder="+509..." value={formData.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input type="date" name="date" required min={today} value={formData.date} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Heure</label>
                    <input type="time" name="time" required min="08:00" max="17:00" value={formData.time} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500" />
                  </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <div className="grid grid-cols-2 gap-4">
                        <div onClick={() => handleTypeChange('presential')} className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center space-x-2 ${formData.type === 'presential' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'border-gray-200'}`}>
                            <MapPin className="h-5 w-5" />
                            <span>Présentielle</span>
                        </div>
                        <div onClick={() => handleTypeChange('video')} className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center space-x-2 ${formData.type === 'video' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-200'}`}>
                            <Video className="h-5 w-5" />
                            <span>Vidéo Meet</span>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Motif</label>
                    <textarea name="reason" rows={2} required value={formData.reason} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:ring-emerald-500 focus:border-emerald-500"></textarea>
                </div>

                <div className="mt-5 sm:mt-6">
                    <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-emerald-600 text-base font-medium text-white hover:bg-emerald-700 focus:outline-none sm:text-sm">
                        Continuer vers le Paiement
                    </button>
                </div>
              </form>
            )}

            {/* STEP 2: CHECKOUT / REVIEW */}
            {step === 2 && (
                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <h4 className="font-semibold text-gray-900 mb-2">Récapitulatif du Rendez-vous</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-500 block">Patient</span>
                                <span className="font-medium text-gray-900">{formData.firstName} {formData.lastName}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 block">Date & Heure</span>
                                <span className="font-medium text-gray-900">{formData.date} à {formData.time}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 block">Type</span>
                                <span className="font-medium text-gray-900 flex items-center">
                                    {formData.type === 'presential' ? <MapPin className="h-3 w-3 mr-1"/> : <Video className="h-3 w-3 mr-1"/>}
                                    {formData.type === 'presential' ? 'Présentielle' : 'Vidéo Conférence'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-medium text-gray-900">Total à Payer</span>
                            <span className="text-2xl font-bold text-emerald-600">{formatCurrency(CONSULTATION_PRICE)}</span>
                        </div>
                        
                        <div className="space-y-3">
                             <div className="relative flex items-start py-3 px-4 border border-emerald-500 bg-emerald-50 rounded-lg">
                                <div className="min-w-0 flex-1 text-sm">
                                    <label htmlFor="pay_clinic" className="font-medium text-gray-900">Payer à la clinique</label>
                                    <p id="pay_clinic-description" className="text-gray-500">Paiement en espèces ou MonCash lors de votre arrivée.</p>
                                </div>
                                <div className="ml-3 flex h-5 items-center">
                                    <input id="pay_clinic" aria-describedby="pay_clinic-description" name="payment_method" type="radio" defaultChecked className="h-4 w-4 text-emerald-600 border-gray-300 focus:ring-emerald-500" />
                                </div>
                            </div>
                             <div className="relative flex items-start py-3 px-4 border border-gray-200 rounded-lg opacity-60">
                                <div className="min-w-0 flex-1 text-sm">
                                    <label className="font-medium text-gray-900">Carte de Crédit (Bientôt)</label>
                                    <p className="text-gray-500">Paiement sécurisé en ligne non disponible pour le moment.</p>
                                </div>
                                <div className="ml-3 flex h-5 items-center">
                                    <CreditCard className="h-4 w-4 text-gray-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 sm:mt-6 flex gap-3">
                         <button onClick={() => setStep(1)} type="button" className="flex-1 inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:text-sm">
                            Retour
                        </button>
                        <button onClick={handleFinalSubmit} disabled={loading} type="button" className="flex-1 inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-emerald-600 text-base font-medium text-white hover:bg-emerald-700 focus:outline-none sm:text-sm disabled:opacity-50">
                            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Confirmer Rendez-vous'}
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 3 && (
                 <div className="text-center py-8">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-6">
                        <CheckCircle className="h-10 w-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-medium text-gray-900 mb-2">Réservation Confirmée!</h3>
                    <p className="text-gray-500 mb-8">
                        Votre rendez-vous avec Dr. Maxo Noel a été enregistré.<br/>
                        Un email de confirmation a été envoyé à <strong>{formData.email}</strong>.
                    </p>
                    <button onClick={handleClose} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-emerald-600 text-base font-medium text-white hover:bg-emerald-700 focus:outline-none sm:text-sm">
                        Fermer
                    </button>
                 </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;