import React, { useState } from 'react';

// NOTE: Koi extra supabase import line yahan top par nahi honi chahiye!
export default function PortalView({ user, fetchProducts, supabase }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert("Check your email for the confirmation link!");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('products').insert([
      { title, description, price: parseFloat(price), image_url: imageUrl }
    ]);
    if (error) {
      alert(error.message);
    } else {
      alert("🎁 New Perfume Pack successfully added to ScentVibe collection!");
      setTitle(''); setDescription(''); setPrice(''); setImageUrl('');
      fetchProducts();
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto bg-white border border-pink-100 p-8 rounded-2xl shadow-sm my-12">
        <h2 className="text-2xl font-black text-center text-pink-600 mb-6">{isSignUp ? 'Create Admin Account' : 'Admin Portal Access'}</h2>
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 focus:outline-none focus:border-pink-400 text-sm" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 focus:outline-none focus:border-pink-400 text-sm" required />
          </div>
          <button type="submit" className="w-full bg-pink-500 text-white font-bold py-3 rounded-xl hover:bg-pink-600 transition shadow-sm mt-2">
            {isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-4 cursor-pointer hover:underline" onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp ? 'Already an admin? Log in' : 'Need admin privileges? Register here'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white border border-pink-100 p-8 rounded-2xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-pink-600">✨ Add Premium Product</h2>
        <button onClick={() => supabase.auth.signOut()} className="text-xs font-bold text-red-500 border border-red-100 px-3 py-1.5 rounded-xl hover:bg-red-50 transition">Log Out</button>
      </div>
      <form onSubmit={handleAddProduct} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Product Title</label>
          <input type="text" placeholder="e.g., Luxury Rose & Vanilla Pack" value={title} onChange={e => setTitle(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-400" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
          <textarea placeholder="Describe fragrance notes..." value={description} onChange={e => setDescription(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 text-sm h-24 focus:outline-none focus:border-pink-400" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price ($)</label>
          <input type="number" placeholder="59.99" value={price} onChange={e => setPrice(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-400" required />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image URL</label>
          <input type="url" placeholder="https://unsplash.com... (Direct Image Link)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full border border-pink-100 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-400" required />
        </div>
        <button type="submit" className="w-full bg-pink-500 text-white font-bold py-3 rounded-xl hover:bg-pink-600 transition shadow-sm">
          Publish to Live Store
        </button>
      </form>
    </div>
  );
}
