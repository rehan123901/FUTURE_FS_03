import { getProducts } from '@/lib/mockData';
import ProductCard from '@/components/ProductCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    featured?: string;
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const products = await getProducts({
    category: searchParams.category,
    featured: searchParams.featured === 'true' ? true : undefined,
    limit: 20
  });

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-black mb-4">
              {searchParams.category ? 
                `${searchParams.category.charAt(0).toUpperCase() + searchParams.category.slice(1)} Shoes` : 
                'All Products'
              }
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our complete collection of Nike shoes, designed for performance and style.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/products"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                !searchParams.category 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Products
            </a>
            <a
              href="/products?category=running"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                searchParams.category === 'running' 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Running
            </a>
            <a
              href="/products?category=basketball"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                searchParams.category === 'basketball' 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Basketball
            </a>
            <a
              href="/products?category=lifestyle"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                searchParams.category === 'lifestyle' 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Lifestyle
            </a>
            <a
              href="/products?category=training"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                searchParams.category === 'training' 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Training
            </a>
            <a
              href="/products?featured=true"
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                searchParams.featured === 'true' 
                  ? 'bg-black text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Featured
            </a>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                No products found
              </h3>
              <p className="text-gray-600 mb-8">
                Try adjusting your filters or browse all products.
              </p>
              <a
                href="/products"
                className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
              >
                View All Products
              </a>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export async function generateMetadata({ searchParams }: ProductsPageProps) {
  const title = searchParams.category 
    ? `${searchParams.category.charAt(0).toUpperCase() + searchParams.category.slice(1)} Shoes - Nike`
    : 'All Products - Nike';
  
  const description = searchParams.category
    ? `Shop ${searchParams.category} shoes from Nike. Find the perfect pair for your needs.`
    : 'Shop the complete collection of Nike shoes. Find your perfect pair for any activity.';

  return {
    title,
    description,
  };
}
