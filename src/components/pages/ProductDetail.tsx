import React, { useState, useEffect } from 'react';
import { productService } from '../../lib/api';
import { Product } from '../../types';
import { Star, ChevronLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Topbar } from '../layout/Topbar';
import { Badge } from '../ui/Badge';
import LoadingSkeleton from '../shared/LoadingSkeleton';

interface ProductDetailProps {
  productId: string;
  onNavigate: (route: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ productId, onNavigate }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const fetchDesc = async () => {
      setLoading(true);
      try {
        const item = await productService.getProductById(productId);
        setProduct(item);
        if (item.colors && item.colors.length > 0) setSelectedColor(item.colors[0]);
        if (item.sizes && item.sizes.length > 0) setSelectedSize(item.sizes[0]);
      } catch (err) {
        console.error('Failed to fetch detailed catalog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDesc();
  }, [productId]);

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bg-base flex flex-col justify-between overflow-x-hidden font-sans select-none">
      
      {/* Top sticky app header */}
      <Topbar onNavigate={onNavigate} currentRoute={`/product/${productId}`} />

      {/* Main viewport block */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col gap-6">
        
        {/* Back Link indicator line */}
        <button
          onClick={() => onNavigate('/chat')}
          className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-gold-primary transition-colors cursor-pointer w-fit"
        >
          <ChevronLeft size={16} />
          <span>Return to Chat Conversations</span>
        </button>

        {loading ? (
          <div className="py-12">
            <LoadingSkeleton type="product-detail" />
          </div>
        ) : !product ? (
          <div className="text-center py-20 bg-bg-surface border border-border-subtle rounded-3xl">
            <p className="text-text-secondary text-sm">Product specifications are unavailable or expired.</p>
          </div>
        ) : (
          /* Split Grid Block */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            
            {/* LEFT HALF IMAGE HERO BLOCK */}
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle shadow-[0_12px_45px_rgba(0,0,0,0.55)]">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center font-display font-bold text-lg uppercase tracking-widest text-[#FF5555]">
                  Out of Stock
                </div>
              )}
            </div>

            {/* RIGHT HALF DETAILED METADATA BLOCK */}
            <div className="flex flex-col gap-6 lg:py-2">
              
              {/* Category, Stock status and scoring stars */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-gold-primary uppercase tracking-widest">
                    {product.category}
                  </span>
                  
                  <Badge variant={product.inStock ? 'success' : 'secondary'}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                </div>

                <h1 className="font-display font-extrabold text-2xl sm:text-3.5xl text-text-primary tracking-tight leading-snug">
                  {product.name}
                </h1>

                {/* Rating layout */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={
                          i < Math.floor(product.rating)
                            ? 'text-gold-primary fill-gold-primary'
                            : 'text-text-muted fill-transparent'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-text-primary mt-0.5">{product.rating}</span>
                  <span className="text-xs text-text-secondary mt-0.5">• ({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Pricing section with font: JetBrains Mono */}
              <div className="flex items-baseline gap-2.5 py-4 border-y border-border-subtle">
                <span className="text-3xl font-extrabold text-gold-primary font-mono tracking-tight">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-text-muted line-through font-mono">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.originalPrice > product.price && (
                  <span className="text-xs font-bold text-emerald-400 font-sans ml-2">
                    Save {(product.originalPrice - product.price).toFixed(2)}$
                  </span>
                )}
              </div>

              {/* Paragraph details descriptions */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-bold text-text-primary uppercase tracking-wider select-none">
                  Product Overview
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Interactive color picker swatches row */}
              {product.colors && product.colors.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-text-primary uppercase tracking-wider select-none">
                      Available Colors:
                    </span>
                    <span className="text-xs font-semibold text-gold-primary/95 capitalize">
                      {selectedColor}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {product.colors.map((color) => {
                      const isSelected = color === selectedColor;
                      return (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition-all relative flex items-center justify-center cursor-pointer
                            ${isSelected ? 'border-gold-primary scale-110 shadow-[0_0_8px_rgba(201,168,50,0.4)]' : 'border-border-medium hover:border-text-secondary'}`}
                          style={{ backgroundColor: color }}
                          title={color}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-black border border-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Interactive Sizes grid block */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-text-primary uppercase tracking-wider select-none">
                      Select Size:
                    </span>
                    <span className="text-xs font-semibold text-gold-primary font-mono">{selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = size === selectedSize;
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-12 h-10 px-3 rounded-[8px] font-sans text-xs font-semibold border transition-all cursor-pointer flex items-center justify-center
                            ${isSelected
                              ? 'bg-gold-primary text-black border-gold-primary font-bold shadow-[0_0_8px_rgba(201,168,50,0.25)]'
                              : 'bg-bg-input text-text-secondary border-border-medium hover:border-text-secondary'}`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ADD TO CART ACTION CTA */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4 py-4 border-t border-border-subtle">
                <Button
                  variant="primary"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 py-4 font-bold tracking-wide cursor-pointer bg-gradient-to-r from-gold-primary to-gold-deep"
                >
                  {isAdded ? '✓ Item Saved' : 'Complete Purchase'}
                </Button>
                
                <Button
                  variant="secondary"
                  onClick={() => onNavigate('/chat')}
                  className="px-6 py-4 font-medium hover:bg-bg-hover cursor-pointer"
                >
                  Keep Searching
                </Button>
              </div>

              {/* Guarantees Icons List */}
              <div className="grid grid-cols-3 gap-2 mt-2 pt-4 border-t border-border-subtle/50 text-center text-[10px] text-text-muted">
                <div className="flex flex-col items-center gap-1.5">
                  <Truck size={14} className="text-gold-primary" />
                  <span>Free Express Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <ShieldCheck size={14} className="text-gold-primary" />
                  <span>Secured Checkout</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <RefreshCw size={14} className="text-gold-primary" />
                  <span>30-Day Easy Returns</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>
      
    </div>
  );
};

export default ProductDetail;
