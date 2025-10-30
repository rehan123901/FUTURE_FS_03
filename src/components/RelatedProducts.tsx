import Link from 'next/link';
import { Product } from '@/lib/mockData';
import ProductCard from './ProductCard';

interface RelatedProductsProps {
  products: Product[];
}

const RelatedProducts = ({ products }: RelatedProductsProps) => {
  if (products.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-black mb-4">You Might Also Like</h2>
        <p className="text-lg text-gray-600">
          Discover more products in the same category
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          href={`/products?category=${products[0].category.toLowerCase()}`}
          className="inline-flex items-center bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
        >
          View All {products[0].category} Shoes
          <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
};

export default RelatedProducts;
