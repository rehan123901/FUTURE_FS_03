import Link from 'next/link';
import { Product } from '@/lib/mockData';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return `$${price}`;
  };

  const getDiscountPercentage = () => {
    if (product.originalPrice && product.originalPrice > product.price) {
      const discount = ((product.originalPrice - product.price) / product.originalPrice) * 100;
      return Math.round(discount);
    }
    return null;
  };

  const discountPercentage = getDiscountPercentage();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      {/* Product Image */}
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">N</span>
            </div>
          </div>
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Quick View
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                New
              </span>
            )}
            {product.isOnSale && discountPercentage && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                -{discountPercentage}%
              </span>
            )}
            <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
              {product.category}
            </span>
          </div>

          {/* Wishlist Button */}
          <button className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-xl font-semibold text-black hover:text-gray-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm text-gray-600">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviewCount})</span>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 text-sm line-clamp-2">
          {product.description}
        </p>
        
        {/* Colors */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-sm text-gray-500">Colors:</span>
          <div className="flex space-x-1">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className={`w-4 h-4 rounded-full border border-gray-300 ${
                  color === 'White' ? 'bg-white' :
                  color === 'Black' ? 'bg-black' :
                  color === 'Blue' ? 'bg-blue-500' :
                  color === 'Red' ? 'bg-red-500' :
                  color === 'Gray' ? 'bg-gray-400' :
                  color === 'Green' ? 'bg-green-500' :
                  color === 'Orange' ? 'bg-orange-500' :
                  color === 'Yellow' ? 'bg-yellow-500' :
                  color === 'Pink' ? 'bg-pink-500' :
                  color === 'Black/White' ? 'bg-gradient-to-br from-black to-white' :
                  color === 'Red/White' ? 'bg-gradient-to-br from-red-500 to-white' :
                  color === 'Blue/White' ? 'bg-gradient-to-br from-blue-500 to-white' :
                  color === 'Black/Red' ? 'bg-gradient-to-br from-black to-red-500' :
                  'bg-gray-300'
                }`}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-400">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-black">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-lg text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              product.inStock 
                ? 'bg-black text-white hover:bg-gray-800' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>

        {/* Stock Status */}
        {!product.inStock && (
          <p className="text-red-500 text-sm mt-2">Currently out of stock</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
