import { getProductBySlug, getProducts } from '@/lib/mockData';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGallery from '@/components/ProductGallery';
import ProductDetails from '@/components/ProductDetails';
import RelatedProducts from '@/components/RelatedProducts';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = await getProducts({
    category: product.category,
    limit: 4
  }).then(products => products.filter(p => p.id !== product.id));

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><a href="/" className="hover:text-black transition-colors">Home</a></li>
            <li>/</li>
            <li><a href="/products" className="hover:text-black transition-colors">Products</a></li>
            <li>/</li>
            <li><a href={`/products?category=${product.category.toLowerCase()}`} className="hover:text-black transition-colors">{product.category}</a></li>
            <li>/</li>
            <li className="text-black">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <ProductGallery product={product} />
          
          {/* Product Details */}
          <ProductDetails product={product} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <RelatedProducts products={relatedProducts} />
        )}
      </div>

      <Footer />
    </main>
  );
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product Not Found - Nike',
      description: 'The requested product could not be found.',
    };
  }

  return {
    title: `${product.name} - Nike`,
    description: product.description,
    keywords: `${product.name}, ${product.category}, Nike, shoes, sneakers`,
    openGraph: {
      title: `${product.name} - Nike`,
      description: product.description,
      images: product.images,
    },
  };
}

export async function generateStaticParams() {
  const products = await getProducts();
  
  return products.map((product) => ({
    slug: product.slug,
  }));
}
