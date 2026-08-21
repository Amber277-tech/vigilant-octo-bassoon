import React from 'react';

export default function Header({ currentView, setCurrentView, cartCount, user }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
        <span className="text-2xl font-black tracking-wider text-pink-500">
          SCENT<span className="text-pink-300">VIBE</span>
        </span>
      </div>
      <nav className="flex items-center gap-6">
        <button 
          onClick={() => setCurrentView('home')} 
          className={`font-medium transition text-sm ${currentView === 'home' ? 'text-pink-600 font-bold' : 'text-gray-500 hover:text-pink-400'}`}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentView('portal')} 
          className={`font-medium transition text-sm ${currentView === 'portal' ? 'text-pink-600 font-bold' : 'text-gray-500 hover:text-pink-400'}`}
        >
          {user ? '✨ Admin Panel' : 'Login'}
        </button>
        <button 
          onClick={() => setCurrentView('cart')} 
          className="relative bg-pink-50 text-pink-600 px-4 py-2 rounded-full font-bold text-xs flex items-center gap-2 hover:bg-pink-100 transition"
        >
          🛒 Cart ({cartCount})
        </button>
      </nav>
    </header>
  );
}
