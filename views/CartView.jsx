import React from 'react';
import { supabase } from '../supabaseClient';

export default function CartView({ cart, setCart, user }) {
  const totalBill = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const DEFAULT_PERFUME_IMG = "https://unsplash.com";

  const updateQty = (id, amount) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + amount;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;

    const { error } = await supabase.from('orders').insert([
      {
        user_email: user?.email || 'Anonymous Guest',
        total_bill: totalBill,
        items: cart
      }
    ]);

    if (error) {
      alert(error.message);
    } else {
      alert("🎉 Order Confirmed! Your custom ScentVibe premium set is being packaged.");
      setCart([]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-pink-100 p-8 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-black text-pink-600 mb-6">Your Selected Vibe</h2>
      {cart.length === 0 ? (
        <p className="text-center text-gray-400 py-12 text-sm">Your cart is currently empty. Go pick some scents!</p>
      ) : (
        <div className="space-y-6">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b border-pink-50 pb-4">
              <div className="flex items-center gap-4">
                <img 
                  src={item.image_url || DEFAULT_PERFUME_IMG} 
                  alt={item.title} 
                  className="w-16 h-16 object-cover rounded-xl bg-gray-50" 
                />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">{item.title}</h4>
                  <p className="text-xs text-pink-500 font-bold">${item.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-pink-50 px-3 py-1.5 rounded-xl">
                <button onClick={() => updateQty(item.id, -1)} className="text-pink-500 font-black px-1 hover:text-pink-700">-</button>
                <span className="font-bold text-sm text-pink-700 w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="text-pink-500 font-black px-1 hover:text-pink-700">+</button>
              </div>
            </div>
          ))}
          <div className="pt-4 flex justify-between items-center text-lg font-black text-gray-900">
            <span>Total Bill:</span>
            <span className="text-pink-600">${totalBill.toFixed(2)}</span>
          </div>
          <button onClick={handlePlaceOrder} className="w-full bg-pink-500 text-white font-bold py-4 rounded-xl hover:bg-pink-600 transition shadow-md mt-4 tracking-wide text-xs uppercase">
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}
