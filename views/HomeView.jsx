import React from 'react';

export default function HomeView({ products, onAddToCart }) {
  const DEFAULT_PERFUME_IMG = "https://unsplash.com";

  return (
    <div>
      {/* Premium New Pastel Hero Banner */}
      <div className="bg-gradient-to-tr from-pink-500 via-pink-400 to-rose-200 rounded-3xl p-8 md:p-12 text-white mb-12 shadow-xl shadow-pink-200/40 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="bg-white/20 text-white font-bold tracking-widest text-xs px-3 py-1 rounded-full uppercase">Drop 01 Live</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mt-4 mb-3 text-white drop-shadow-sm">Find Your Signature Aesthetic</h1>
          <p className="text-pink-50 font-medium text-sm md:text-base">Premium perfume gift boxes and decant pairings curated dynamically from our database.</p>
        </div>
      </div>

      {/* Products Grid */}
      <h2 className="text-2xl font-black text-gray-800 mb-6">Explore Vault</h2>
      
      {/* Error-Proof Dynamic Render Wrapper */}
      {!products || products.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-3xl border border-pink-50 shadow-sm max-w-md mx-auto">
          <p className="text-gray-400 text-sm mb-4">No products active in database yet!</p>
          <p className="text-xs text-pink-400">Go to Admin Panel and create your first premium perfume box drop.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-pink-50 shadow-sm hover:shadow-md transition flex flex-col group">
              <div className="h-72 bg-[#FFF9E6]/40 relative overflow-hidden flex items-center justify-center p-4">
                <img 
                  src={product.image_url || DEFAULT_PERFUME_IMG} 
                  alt={product.title} 
                  className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-1 justify-between bg-white border-t border-pink-50">
                <div>
                  <h3 className="font-bold text-base text-gray-900 mb-1">{product.title}</h3>
                  <p className="text-gray-500 text-xs mb-4 line-clamp-2">{product.description}</p>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-lg font-black text-pink-600">${product.price}</span>
                  <button 
                    onClick={() => onAddToCart(product)} 
                    className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
