import Link from 'next/link';

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
   
    <div className="group flex flex-col bg-transparents dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-5 shadow-sm hover:shadow-xl transition-all duration-300">
      
     
      <div className="h-56 bg-gray-50 dark:bg-gray-50 rounded-2xl p-6 flex items-center justify-center mb-6 overflow-hidden shadow-inner">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
        />
      </div>

      <div className="flex-grow">
      
        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2 block px-1">
          {product.category}
        </span>
        
       
        <h2 className="text-sm font-bold text-gray-400 dark:text-gray-100 line-clamp-2 h-10 px-1">
          {product.title}
        </h2>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-50 dark:border-gray-800">
     
        <p className="text-2xl font-black text-gray-650 dark:text-white mb-4 px-1">
          ${product.price}
        </p>
        
      
        <Link 
          href={`/products/${product.id}`}
          className="flex items-center justify-center w-full py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-2xl text-xs font-black uppercase tracking-wider hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all active:scale-95 shadow-sm"
        >
          Details
        </Link>
      </div>
    </div>
  );
}