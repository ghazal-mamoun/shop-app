'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Hero from './components/Hero';
import CategoryFilters from './components/CategoryFilter';
import ProductCard from './components/ProductCard';

export default function HomePage() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search')?.toLowerCase() || '';

  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories')
        ]);
        setProducts(await prodRes.json());
        setCategories(await catRes.json());
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    let result = products;
    if (activeCategory !== 'all') result = result.filter(p => p.category === activeCategory);
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search));
    setFilteredProducts(result);
  }, [activeCategory, search, products]);

  if (loading) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950">Loading...</div>;

  return (
    <main className="min-h-screen p-6 md:p-12 bg-transparent dark:bg-gray-950 transition-colors duration-300" dir="ltr">
      <div className="max-w-7xl mx-auto">
        
        <Hero />
        <CategoryFilters 
          categories={categories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </main>
  );
}