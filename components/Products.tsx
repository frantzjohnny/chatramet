
import React from 'react';
import { Product } from '../types';
import { formatCurrency } from '../utils';
import { ShoppingBag, Eye, ArrowRight, Grid } from 'lucide-react';

interface ProductsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onViewAll?: () => void;
}

const Products: React.FC<ProductsProps> = ({ products, onAddToCart, onViewProduct, onViewAll }) => {
  // Only show the first 4 products on the landing page
  const featuredProducts = products.slice(0, 4);

  return (
    <div id="products" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center justify-center p-2 bg-emerald-100 rounded-full mb-4">
             <ShoppingBag className="h-5 w-5 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Nos Produits Naturels</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            Remèdes préparés artisanalement avec soin par Dr. Maxo Noel, utilisant des ingrédients locaux de première qualité.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-4 xl:gap-x-8 mb-12">
          {featuredProducts.map((product, index) => (
            <div 
                key={product.id} 
                onClick={() => onViewProduct(product)}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col border border-gray-100 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="aspect-w-1 aspect-h-1 w-full h-56 bg-gray-50 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-500 relative">
                {product.image.includes('http') ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  product.image
                )}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="bg-white text-emerald-600 px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <Eye className="h-4 w-4 mr-2" /> Voir Détails
                    </span>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col relative bg-white">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xl font-bold text-emerald-700">
                    {formatCurrency(product.price)}
                  </p>
                  <button
                    onClick={(e) => {
                        e.stopPropagation(); // Prevent opening detail page when clicking add
                        onAddToCart(product);
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full text-white bg-gray-900 hover:bg-emerald-600 focus:outline-none shadow-md hover:shadow-lg transition-all transform active:scale-95"
                  >
                    <ShoppingBag className="h-4 w-4 mr-1" />
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {onViewAll && (
            <div className="text-center animate-fade-in-up delay-200">
                <button 
                    onClick={onViewAll}
                    className="inline-flex items-center px-8 py-4 border border-emerald-600 text-lg font-medium rounded-full text-emerald-600 bg-white hover:bg-emerald-50 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1"
                >
                    <Grid className="mr-2 h-5 w-5" />
                    Voir tous les produits ({products.length})
                    <ArrowRight className="ml-2 h-5 w-5" />
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default Products;
