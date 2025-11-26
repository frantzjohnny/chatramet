
import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { formatCurrency } from '../utils';
import { ArrowLeft, ShoppingBag, Plus, Minus, Info, AlertTriangle, Leaf, FileText, Eye } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewProduct: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, allProducts, onBack, onAddToCart, onViewProduct }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'usage' | 'warnings'>('description');

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1); // Reset after add
  };

  // Logic for Related Products: Get 3 random products that aren't the current one
  const relatedProducts = useMemo(() => {
     const others = allProducts.filter(p => p.id !== product.id);
     // Simple shuffle
     const shuffled = [...others].sort(() => 0.5 - Math.random());
     return shuffled.slice(0, 3);
  }, [product, allProducts]);

  return (
    <div className="bg-white min-h-screen py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="group flex items-center text-gray-500 hover:text-emerald-600 mb-8 transition-colors"
        >
          <div className="bg-gray-100 p-2 rounded-full mr-3 group-hover:bg-emerald-100 transition-colors">
             <ArrowLeft className="h-5 w-5" />
          </div>
          <span className="font-medium">Retour</span>
        </button>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          {/* Image Gallery */}
          <div className="flex flex-col">
            <div className="w-full aspect-w-1 aspect-h-1 bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center border border-gray-100 shadow-sm text-[10rem]">
              {product.image.includes('http') ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                  product.image
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-2 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>
            
            <div className="mt-3 flex items-center">
              <span className="text-3xl text-emerald-600 font-bold">{formatCurrency(product.price)}</span>
              {product.volume && (
                  <span className="ml-4 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      Format: {product.volume}
                  </span>
              )}
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700 leading-relaxed">
                {product.longDescription || product.description}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 border-b border-gray-200 pb-10">
                <div className="flex items-center border border-gray-300 rounded-full w-max">
                    <button onClick={handleDecrement} className="p-3 hover:bg-gray-50 rounded-l-full text-gray-600">
                        <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 font-semibold text-gray-900 w-12 text-center">{quantity}</span>
                    <button onClick={handleIncrement} className="p-3 hover:bg-gray-50 rounded-r-full text-gray-600">
                        <Plus className="h-4 w-4" />
                    </button>
                </div>
                
                <button
                    onClick={handleAdd}
                    className="flex-1 bg-emerald-600 border border-transparent rounded-full py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-lg shadow-emerald-200 transition-all transform active:scale-95"
                >
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Ajouter au Panier - {formatCurrency(product.price * quantity)}
                </button>
            </div>

            {/* Tabs for Technical/Medical Info */}
            <div className="mt-10">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8 overflow-x-auto no-scrollbar" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('description')}
                            className={`${activeTab === 'description' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                        >
                            <Info className="h-4 w-4 mr-2" /> Détails
                        </button>
                        <button
                            onClick={() => setActiveTab('ingredients')}
                            className={`${activeTab === 'ingredients' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                        >
                            <Leaf className="h-4 w-4 mr-2" /> Ingrédients
                        </button>
                        <button
                            onClick={() => setActiveTab('usage')}
                            className={`${activeTab === 'usage' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                        >
                            <FileText className="h-4 w-4 mr-2" /> Utilisation
                        </button>
                        <button
                            onClick={() => setActiveTab('warnings')}
                            className={`${activeTab === 'warnings' ? 'border-red-500 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                        >
                            <AlertTriangle className="h-4 w-4 mr-2" /> Précautions
                        </button>
                    </nav>
                </div>

                <div className="pt-6">
                    {activeTab === 'description' && (
                        <div className="prose prose-sm text-gray-500">
                            <p>{product.longDescription || product.description}</p>
                            <p className="mt-4"><strong>Format:</strong> {product.volume || 'Standard'}</p>
                        </div>
                    )}
                    
                    {activeTab === 'ingredients' && (
                        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                            <h4 className="text-sm font-bold text-emerald-800 mb-2">Ingrédients Naturels</h4>
                            <p className="text-gray-700">{product.ingredients || "Composition naturelle standard. Voir l'emballage."}</p>
                        </div>
                    )}

                    {activeTab === 'usage' && (
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                             <h4 className="text-sm font-bold text-blue-800 mb-2">Conseils d'utilisation</h4>
                             <p className="text-gray-700">{product.usage || "Consulter un spécialiste pour le dosage."}</p>
                        </div>
                    )}

                    {activeTab === 'warnings' && (
                        <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                             <h4 className="text-sm font-bold text-orange-800 mb-2 flex items-center"><AlertTriangle className="h-4 w-4 mr-1"/> Contre-indications & Avertissements</h4>
                             <p className="text-gray-700">{product.warnings || "Tenir hors de portée des enfants. En cas de doute, consultez votre médecin."}</p>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-24 border-t border-gray-200 pt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Vous aimerez aussi</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedProducts.map((relProduct) => (
                    <div 
                        key={relProduct.id}
                        onClick={() => {
                            window.scrollTo({top: 0, behavior: 'smooth'});
                            onViewProduct(relProduct);
                        }}
                        className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                    >
                         <div className="aspect-w-16 aspect-h-9 h-48 bg-gray-50 flex items-center justify-center text-5xl group-hover:bg-emerald-50 transition-colors relative">
                             {relProduct.image.includes('http') ? (
                                <img src={relProduct.image} alt={relProduct.name} className="w-full h-full object-cover" />
                             ) : relProduct.image}
                             
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-emerald-600 shadow-sm flex items-center">
                                    <Eye className="h-3 w-3 mr-1" /> Voir
                                </span>
                             </div>
                         </div>
                         <div className="p-4">
                             <h3 className="font-bold text-gray-900 group-hover:text-emerald-600">{relProduct.name}</h3>
                             <div className="flex justify-between items-center mt-2">
                                 <span className="text-emerald-700 font-bold">{formatCurrency(relProduct.price)}</span>
                                 <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onAddToCart(relProduct, 1);
                                    }}
                                    className="p-2 bg-gray-100 rounded-full hover:bg-emerald-600 hover:text-white transition-colors"
                                 >
                                     <ShoppingBag className="h-4 w-4" />
                                 </button>
                             </div>
                         </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
