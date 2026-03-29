'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);

  
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  }, []);

  
  const removeItem = (index: number) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto p-10" dir="ltr">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-transparents rounded-xl shadow-sm border">
          <p className="text-gray-500 mb-6">Your cart is empty.</p>
          <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {cartItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                <div>
                  <h2 className="font-semibold text-sm max-w-xs truncate">{item.title}</h2>
                  <p className="text-blue-600 font-bold">${item.price}</p>
                </div>
              </div>
              <button 
                onClick={() => removeItem(index)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-10 p-6 bg-gray-50 rounded-xl border flex justify-between items-center">
            <div>
              <p className="text-gray-600">Total Amount:</p>
              <p className="text-2xl font-black text-gray-900">${totalPrice.toFixed(2)}</p>
            </div>
            <button className="bg-gray-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-gray-800 shadow-lg">
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}