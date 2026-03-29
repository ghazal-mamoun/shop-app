'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto p-10 lg:p-20" dir="ltr">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-gray-600 mb-6">About <span className="text-blue-800">Smart Shopping</span></h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
          We are more than just an e-commerce platform. We are a team dedicated to providing the best quality products with a seamless shopping experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-transparents p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-4">🚀</div>
          <h2 className="text-xl font-bold mb-3">Our Mission</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            To empower customers by offering a diverse range of high-quality products at competitive prices, delivered right to their doorstep.
          </p>
        </div>

        <div className="bg-transparents p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-4">💡</div>
          <h2 className="text-xl font-bold mb-3">Our Vision</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            To become the world's most customer-centric online store, where people can find and discover anything they might want to buy online.
          </p>
        </div>
      </div>

      <div className="bg-blue-800 rounded-3xl p-10 text-center text-white shadow-xl shadow-blue-100">
        <h2 className="text-2xl font-bold mb-4">Ready to start shopping?</h2>
        <p className="mb-8 opacity-90">Explore our latest collection and find exactly what you need.</p>
        <Link 
          href="/" 
          className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-black hover:bg-gray-100 transition shadow-lg inline-block"
        >
          Back to Shop
        </Link>
      </div>
    </div>
  );
}