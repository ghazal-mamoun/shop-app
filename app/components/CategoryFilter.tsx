interface Props {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export default function CategoryFilters({ categories, activeCategory, setActiveCategory }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      <button
        onClick={() => setActiveCategory('all')}
        className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border shadow-sm ${
          activeCategory === 'all' 
          ? 'bg-blue-600 text-white border-blue-600' 
          : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`px-6 py-2.5 rounded-2xl text-sm font-bold capitalize transition-all border shadow-sm ${
            activeCategory === cat 
            ? 'bg-blue-600 text-white border-blue-600' 
            : 'bg-transparent dark:bg-gray-900 text-gray-500 dark:text-gray-900 border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}