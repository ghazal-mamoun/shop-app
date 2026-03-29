'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ProductDetails() {
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    async function getProduct() {
      try {
        if (!params.id) return;
        const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    }
    getProduct();
  }, [params.id]);

  const addToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, productName: product.title }),
      });

      const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
      const productToAdd = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image 
      };

      localStorage.setItem('cart', JSON.stringify([...currentCart, productToAdd]));
      window.dispatchEvent(new Event('cartUpdated'));
      alert(`"${product.title}" added to cart!`);
    } catch (error) {
      alert("Something went wrong.");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-bold text-blue-600 dark:text-blue-400 dark:bg-gray-950 min-h-screen">Loading details...</div>;
  if (!product) return <div className="p-20 text-center text-red-500 dark:bg-gray-950 min-h-screen">Product not found.</div>;

  return (
    <div className="min-h-screen bg-transparents dark:bg-gray-950 transition-colors duration-300 py-10" dir="ltr">
      <div className="max-w-6xl mx-auto px-6">
        

        <Link href="/" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-8 inline-flex items-center gap-2 font-bold transition">
          <span>←</span> Back to Shop
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-transparent dark:bg-gray-900 p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 transition-colors duration-300">
        
          <div className="flex items-center justify-center bg-transparent rounded-3xl p-8 border border-gray-50 dark:border-gray-800 shadow-inner">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-h-[450px] object-contain hover:scale-110 transition-transform duration-500" 
            />
          </div>
      
          <div className="flex flex-col justify-center">
            <span className="text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4 bg-transparents dark:bg-blue-900/30 px-4 py-1.5 rounded-full w-fit">
              {product.category}
            </span>
            
            <h1 className="text-3xl md:text-5xl font-black text-gray-550 dark:text-white mb-6 leading-[1.1]">
              {product.title}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed text-lg font-medium">
              {product.description}
            </p>
          
            <div className="flex items-center justify-between mb-10 pb-8 border-b border-gray-100 dark:border-gray-800">
              <span className="text-5xl font-black text-gray-550 dark:text-white tracking-tighter">
                ${product.price.toFixed(2)}
              </span>
              
              <div className="flex items-center gap-2 text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded-2xl border border-yellow-100 dark:border-yellow-900/30">
                <span className="font-black text-xl">{product.rating?.rate}</span>
                <span className="text-xl">⭐</span>
              </div>
            </div>
            
            <button 
              onClick={addToCart}
              disabled={adding}
              className={`w-full py-6 rounded-3xl font-black text-xl shadow-2xl transition-all active:scale-[0.97] ${
                adding 
                ? 'bg-gray-200 dark:bg-gray-800 cursor-not-allowed text-gray-400' 
                : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 hover:shadow-blue-200 dark:hover:shadow-blue-900/40'
              }`}
            >
              {adding ? 'Processing...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}