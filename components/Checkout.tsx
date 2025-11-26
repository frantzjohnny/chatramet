import React, { useState } from 'react';
import { CartItem } from '../types';
import { formatCurrency } from '../utils';
import { ArrowLeft, CreditCard, Truck, CheckCircle } from 'lucide-react';

interface CheckoutProps {
  cartItems: CartItem[];
  onBack: () => void;
  onComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cartItems, onBack, onComplete }) => {
  const [loading, setLoading] = useState(false);
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 250; // Flat rate

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
            <button onClick={onBack} className="flex items-center text-emerald-600 hover:text-emerald-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au magasin
            </button>
        </div>
        
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Finaliser la Commande</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          {/* Order Summary (Right Column on Desktop, Top on Mobile) */}
          <section className="lg:col-span-5 bg-white rounded-lg shadow-sm p-6 lg:order-last mb-8 lg:mb-0">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Votre Panier</h2>
            <ul className="divide-y divide-gray-200 mb-4">
                {cartItems.map((item) => (
                    <li key={item.id} className="flex py-4">
                        <div className="h-16 w-16 bg-emerald-50 rounded-md flex items-center justify-center text-2xl border border-gray-100">
                            {item.image}
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                            <p className="text-sm text-gray-500">Qté: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-medium text-gray-900">{formatCurrency(item.price * item.quantity)}</p>
                    </li>
                ))}
            </ul>
            <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Sous-total</span>
                    <span className="font-medium text-gray-900">{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Livraison</span>
                    <span className="font-medium text-gray-900">{formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-gray-200 pt-2 mt-2">
                    <span className="text-gray-900">Total</span>
                    <span className="text-emerald-600">{formatCurrency(total + shipping)}</span>
                </div>
            </div>
          </section>

          {/* Checkout Form */}
          <section className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Shipping Info */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <Truck className="h-5 w-5 mr-2 text-emerald-600" /> 
                        Informations de Livraison
                    </h2>
                    <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Prénom</label>
                            <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nom</label>
                            <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Adresse</label>
                            <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Ville</label>
                            <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                            <input type="tel" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        </div>
                    </div>
                </div>

                {/* Payment Info */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                        <CreditCard className="h-5 w-5 mr-2 text-emerald-600" /> 
                        Paiement
                    </h2>
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <input id="payment-moncash" name="payment" type="radio" defaultChecked className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300" />
                            <label htmlFor="payment-moncash" className="ml-3 block text-sm font-medium text-gray-700">
                                MonCash
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input id="payment-cod" name="payment" type="radio" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300" />
                            <label htmlFor="payment-cod" className="ml-3 block text-sm font-medium text-gray-700">
                                Paiement à la livraison
                            </label>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-600 border border-transparent rounded-md shadow-sm py-4 px-4 text-lg font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
                >
                    {loading ? 'Traitement en cours...' : `Confirmer la Commande (${formatCurrency(total + shipping)})`}
                </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Checkout;