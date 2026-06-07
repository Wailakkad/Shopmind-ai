import React from 'react';
import { Product } from '../../types';
import ProductCard from './ProductCard';

interface ProductCardRowProps {
  products: Product[];
  onNavigate: (productId: string) => void;
}

export const ProductCardRow: React.FC<ProductCardRowProps> = ({ products, onNavigate }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="w-full py-2 flex flex-col gap-2">
      {/* Horizontal viewport with thin scrollbar */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar scrollbar-horizontal max-w-full">
        {products.map((product) => (
          <div key={product._id} className="w-[220px] sm:w-[240px] flex-shrink-0">
            <ProductCard product={product} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCardRow;
