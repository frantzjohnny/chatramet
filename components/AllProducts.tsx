
import React, { useState } from 'react';
import { Product } from '../types';
import { formatCurrency } from '../utils';
import { ShoppingBag, Eye, Search, Filter, ArrowLeft } from 'lucide-react';

interface AllProductsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onBack: () => void;
}

const AllProducts: React.FC<AllProductsProps> = ({ products, onAddToCart, onViewProduct, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
            <button 
                onClick={onBack}
                className="group flex items-center text-gray-500 hover:text-emerald-600 transition-colors"
            >
                <div className="bg-white p-2 rounded-full mr-3 shadow-sm group-hover:bg-emerald-100 transition-colors">
                    <ArrowLeft className="h-5 w-5" />
                </div>
                <span className="font-medium">Retour à l'accueil</span>
            </button>
        </div>

        {/* Header Section */}
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">La Boutique Naturelle</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Explorez notre gamme complète de remèdes traditionnels, préparés avec soin pour votre bien-être.
            </p>
        </div>

        {/* Search & Filter */}
        <div className="max-w-2xl mx-auto mb-12 relative">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Rechercher un produit (ex: Huile, Thé...)" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none text-gray-700"
                />
                <Search className="absolute left-4 top-4 h-6 w-6 text-gray-400" />
            </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-500 text-sm">
            {filteredProducts.length} produit{filteredProducts.length !== 1 ? 's' : ''} trouvé{filteredProducts.length !== 1 ? 's' : ''}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filteredProducts.map((product, index) => (
                <div 
                    key={product.id} 
                    onClick={() => onViewProduct(product)}
                    className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col border border-gray-100 cursor-pointer"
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
                            e.stopPropagation();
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
        ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <Filter className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">Aucun produit trouvé</h3>
                <p className="mt-1 text-gray-500">Essayez de modifier votre recherche.</p>
                <button 
                    onClick={() => setSearchTerm('')}
                    className="mt-4 text-emerald-600 font-medium hover:text-emerald-700 underline"
                >
                    Voir tous les produits
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
