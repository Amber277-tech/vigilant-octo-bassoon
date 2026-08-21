import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-purple-50 py-6 text-center text-xs text-gray-400 mt-12">
      <p>© 2026 ScentVibe Inc. Curated Fragrances for the Next Gen.</p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">Terms</a>
        <a href="#" className="hover:underline">Support</a>
      </div>
    </footer>
  );
}
