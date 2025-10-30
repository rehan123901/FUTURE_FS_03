'use client';

import { useState } from 'react';
import { Product } from '@/lib/mockData';

interface ProductDetailsProps {
  product: Product;
}

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);

  const formatPrice = (price: number) => `$${price}`;
  
  const getDiscountPercentage = () => {
    if (product.originalPrice && product.originalPrice > product.price) {
      const discount = ((product.originalPrice - product.price) / product.originalPrice) * 100;
      return Math.round(discount);
    }
    return null;
  };

  const discountPercentage = getDiscountPercentage();

  return (
    <div className="space-y-8">
      {/* Product Title and Rating */}
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">{product.name}</h2>
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-lg font-medium">{product.rating}</span>
            <span className="text-gray-500">({product.reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center space-x-4">
        <span className="text-4xl font-bold text-black">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && product.originalPrice > product.price && (
          <>
            <span className="text-2xl text-gray-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
              Save {formatPrice(product.originalPrice - product.price)}
            </span>
          </>
        )}
      </div>

      {/* Description */}
      <div>
        <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>
      </div>

      {/* Color Selection */}
      <div>
        <h3 className="text-lg font-semibold text-black mb-3">Color: {selectedColor}</h3>
        <div className="flex space-x-3">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-12 h-12 rounded-full border-2 transition-all ${
                selectedColor === color 
                  ? 'border-black scale-110' 
                  : 'border-gray-300 hover:border-gray-400'
              } ${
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
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <h3 className="text-lg font-semibold text-black mb-3">Size</h3>
        <div className="grid grid-cols-4 gap-3">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                selectedSize === size
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="text-lg font-semibold text-black mb-3">Quantity</h3>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <div className="space-y-4">
        <button 
          className={`w-full py-4 rounded-full font-semibold text-lg transition-colors ${
            product.inStock 
              ? 'bg-black text-white hover:bg-gray-800' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!product.inStock || !selectedSize}
        >
          {product.inStock 
            ? selectedSize 
              ? 'Add to Cart' 
              : 'Select a Size'
            : 'Out of Stock'
          }
        </button>
        
        {product.inStock && (
          <button className="w-full py-4 rounded-full font-semibold text-lg border-2 border-black text-black hover:bg-black hover:text-white transition-colors">
            Add to Wishlist
          </button>
        )}
      </div>

      {/* Features */}
      <div>
        <h3 className="text-lg font-semibold text-black mb-3">Key Features</h3>
        <ul className="space-y-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Specifications */}
      <div>
        <h3 className="text-lg font-semibold text-black mb-3">Specifications</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key} className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">{key}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
