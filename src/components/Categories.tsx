import Link from 'next/link';
import { getCategories } from '@/lib/mockData';

const Categories = async () => {
  const categories = await getCategories();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the perfect shoes for your sport, activity, or lifestyle.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group relative overflow-hidden rounded-3xl bg-gray-900 text-white hover:scale-105 transition-transform duration-300"
            >
              {/* Background Image */}
              <div className="aspect-[3/2] bg-gradient-to-br from-gray-800 to-gray-900 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-bold">{category.name}</h3>
                      <span className="text-sm text-gray-300 bg-white/20 px-3 py-1 rounded-full">
                        {category.productCount}+ Models
                      </span>
                    </div>
                    <p className="text-lg text-gray-300 max-w-md">
                      {category.description}
                    </p>
                    
                    {/* Arrow */}
                    <div className="flex items-center text-white group-hover:translate-x-2 transition-transform duration-300">
                      <span className="font-semibold">Shop Now</span>
                      <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Icon */}
                <div className="absolute top-8 right-8">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    {category.name === 'Running' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {category.name === 'Basketball' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {category.name === 'Training' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                    {category.name === 'Lifestyle' && (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="text-xl font-semibold text-black">Free Shipping</h4>
              <p className="text-gray-600">On orders over $75</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-semibold text-black">60-Day Returns</h4>
              <p className="text-gray-600">No questions asked</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-semibold text-black">Expert Support</h4>
              <p className="text-gray-600">24/7 customer service</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;
