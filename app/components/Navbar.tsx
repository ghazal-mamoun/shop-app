'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme, setTheme } = useTheme();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [cartCount, setCartCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateCartCount();
    
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('storage', updateCartCount);
    
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.length);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(searchTerm.trim() ? `/?search=${encodeURIComponent(searchTerm)}` : '/');
  };

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-gray-950/80 dark:border-gray-800 transition-colors duration-300" dir="ltr">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center gap-4">
          
          
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="flex text-2xl tracking-tighter">
              <span className="font-black text-blue-800 dark:text-blue-500">Smart</span>
              <span className="font-bold text-gray-600 dark:text-white">Shopping</span>
            </div>
          </Link>

          
          <div className="flex-grow max-w-md hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..." 
                className="w-full bg-gray-100 dark:bg-gray-900 border-none rounded-2xl py-2.5 px-5 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm text-gray-900 dark:text-white"
              />
              <button type="submit" className="absolute right-4 top-3 text-gray-400">🔍</button>
            </form>
          </div>

          
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="hidden sm:flex gap-6 font-semibold text-gray-600 dark:text-gray-400 text-sm">
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</Link>
              <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 border-l dark:border-gray-800 pl-4 sm:pl-6">
              
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:scale-90 text-xl"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              
              <Link href="/cart" className="relative p-2.5 group rounded-xl bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all">
                <span className="text-2xl block">🛍️</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-lg animate-in zoom-in">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}