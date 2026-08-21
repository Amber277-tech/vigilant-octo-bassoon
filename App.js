import React, { useState, useEffect } from 'react';
import './index.css';
import { supabase } from './supabaseClient';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import PortalView from './views/PortalView';
import CartView from './views/CartView';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); 
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  // Database fetch handler completely separated
  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        setProducts(data);
      } else {
        console.error("Supabase Read Error:", error);
      }
    } catch (err) {
      console.error("Fetch implementation failed:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    
    // Core single initialization block for session safety
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9E6]/30 text-[#2C2C2C] font-sans antialiased">
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        cartCount={cartCount} 
        user={user} 
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {currentView === 'home' && (
          <HomeView products={products} onAddToCart={addToCart} />
        )}
        {currentView === 'portal' && (
  <PortalView user={user} fetchProducts={fetchProducts} supabase={supabase} />
)}

        {currentView === 'portal' && (
          <PortalView user={user} fetchProducts={fetchProducts} />
        )}
        {currentView === 'cart' && (
          <CartView cart={cart} setCart={setCart} user={user} />
        )}
      </main>

      <Footer />
    </div>
  );
}
