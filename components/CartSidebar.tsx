import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency } from '../utils';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: number) => void;
  onClearCart: () => void; // Actually triggers checkout view now
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
          onClick={onClose}
        ></div>

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
              <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-gray-900" id="slide-over-title">Panier d'achats</h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button
                      type="button"
                      className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                      onClick={onClose}
                    >
                      <span className="sr-only">Fermer</span>
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flow-root">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-10">
                            <ShoppingBag className="mx-auto h-12 w-12 text-gray-300" />
                            <p className="mt-4 text-gray-500">Votre panier est vide.</p>
                        </div>
                    ) : (
                        <ul role="list" className="-my-6 divide-y divide-gray-200">
                        {cartItems.map((item) => (
                            <li key={item.id} className="flex py-6">
                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 flex items-center justify-center bg-emerald-50 text-4xl">
                                {item.image}
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                                <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <h3>{item.name}</h3>
                                    <p className="ml-4">{formatCurrency(item.price * item.quantity)}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">{item.description.substring(0, 30)}...</p>
                                </div>
                                <div className="flex flex-1 items-end justify-between text-sm">
                                <p className="text-gray-500">Qté {item.quantity}</p>

                                <div className="flex">
                                    <button
                                    type="button"
                                    onClick={() => onRemoveItem(item.id)}
                                    className="font-medium text-red-600 hover:text-red-500 flex items-center"
                                    >
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Supprimer
                                    </button>
                                </div>
                                </div>
                            </div>
                            </li>
                        ))}
                        </ul>
                    )}
                  </div>
                </div>
              </div>

              {cartItems.length > 0 && (
                <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Sous-total</p>
                    <p>{formatCurrency(total)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">Taxes et frais calculés à la caisse.</p>
                  <div className="mt-6">
                    <button
                      onClick={onClearCart}
                      className="flex w-full items-center justify-center rounded-md border border-transparent bg-emerald-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-emerald-700 transition-colors"
                    >
                      Commander Maintenant
                    </button>
                  </div>
                  <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                    <p>
                      ou{' '}
                      <button
                        type="button"
                        className="font-medium text-emerald-600 hover:text-emerald-500"
                        onClick={onClose}
                      >
                        Continuer vos achats
                        <span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;