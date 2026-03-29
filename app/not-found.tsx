import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 transition-colors duration-300 bg-transparents dark:bg-gray-950">
      
    
      <div className="relative mb-8">
        <h1 className="text-9xl font-black text-gray-100 dark:text-gray-900 select-none">
          404
        </h1>
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl font-bold text-blue-600 dark:text-blue-400 w-full">
          Oops!
        </p>
      </div>


      <h2 className="text-3xl font-black text-gray-950 dark:text-white mb-4">
        Page Not Found
      </h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-10 leading-relaxed font-medium">
        The page you are looking for doesn't exist. It might have been moved or deleted.
      </p>

      <Link 
        href="/"
        className="px-10 py-4 bg-blue-800 text-white rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl hover:bg-blue-700 transition-all active:scale-95 shadow-blue-200 dark:shadow-none"
      >
        Back to Home
      </Link>
    </div>
  )
}