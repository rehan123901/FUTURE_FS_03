'use client';

import { useState } from 'react';
import { Product } from '@/lib/mockData';

interface ProductGalleryProps {
  product: Product;
}

const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // For demo purposes, we'll create multiple images from the single placeholder
  const images = [
    product.images[0],
    product.images[1] || product.images[0],
    product.images[0],
    product.images[1] || product.images[0],
  ];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
        <div className="w-full h-full flex items-center justify-center relative">
          <div className="w-32 h-32 bg-black rounded-full flex items-center justify-center">
            <span className="text-white text-4xl font-bold">N</span>
          </div>
          
          {/* Image Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
              {product.category}
            </span>
          </div>

          {/* Wishlist Button */}
          <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Thumbnail Images */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImageIndex(index)}
            className={`aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border-2 transition-colors ${
              selectedImageIndex === index 
                ? 'border-black' 
                : 'border-transparent hover:border-gray-300'
            }`}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">N</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Product Info Badges */}
      <div className="flex flex-wrap gap-2">
        {product.isNew && (
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            New Arrival
          </span>
        )}
        {product.isFeatured && (
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </span>
        )}
        {product.isOnSale && product.originalPrice && (
          <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            On Sale
          </span>
        )}
        <span className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
          {product.brand}
        </span>
      </div>
    </div>
  );
};

export default ProductGallery;
