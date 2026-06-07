import React from 'react';
import { Product } from '../../types';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onNavigate: (productId: string) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate, className = '' }) => {
  const discountRate = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={() => onNavigate(product._id)}
      className={`group bg-bg-surface border border-border-subtle rounded-2xl overflow-hidden p-4 flex flex-col gap-3 font-sans transition-all duration-300 cursor-pointer select-none
        hover:border-gold-primary/60 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(201,168,50,0.15)]
        ${className}`}
    >
      {/* Product Image Panel */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-bg-input border border-border-subtle flex-shrink-0">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        {discountRate > 0 && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-sans text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
            {discountRate}% Off
          </div>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center font-display font-bold text-xs uppercase tracking-widest text-[#FF5555]">
            Out of Stock
          </div>
        )}
      </div>

      {/* Info Container */}
      <div className="flex flex-col flex-grow justify-between gap-2.5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-text-secondary uppercase font-semibold tracking-wider font-sans">
            {product.category}
          </span>
          <h3 className="font-semibold text-sm text-text-primary group-hover:text-gold-primary transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>
          
          {/* Reviews Rating Layout */}
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < Math.floor(product.rating)
                      ? 'text-gold-primary fill-gold-primary'
                      : 'text-text-muted fill-transparent'
                  }
                />
              ))}
            </div>
            <span className="text-[10px] text-text-secondary font-mono mt-0.5">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Pricing & CTA Line */}
        <div className="flex items-center justify-between gap-2 mt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold text-gold-primary font-mono">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-text-muted line-through font-mono">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <span className="text-xs font-semibold text-gold-primary hover:text-gold-bright transition-colors duration-150 inline-flex items-center gap-0.5 font-sans">
            View Product →
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
