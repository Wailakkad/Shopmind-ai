import React from 'react';

interface LoadingSkeletonProps {
  type?: 'card' | 'text' | 'image' | 'sidebar-item' | 'product-detail';
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ type = 'card', count = 1 }) => {
  const items = Array.from({ length: count });

  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {items.map((_, i) => (
          <div key={i} className="bg-bg-surface border border-border-subtle rounded-2xl p-6 flex flex-col gap-4 animate-pulse">
            <div className="w-full aspect-square bg-bg-hover rounded-xl" />
            <div className="h-4 bg-bg-hover rounded w-3/4" />
            <div className="h-3 bg-bg-hover rounded w-1/2" />
            <div className="flex justify-between items-center mt-2">
              <div className="h-5 bg-bg-hover rounded w-1/4" />
              <div className="h-8 bg-bg-hover rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'sidebar-item') {
    return (
      <div className="flex flex-col gap-3 w-full">
        {items.map((_, i) => (
          <div key={i} className="h-11 bg-bg-surface/50 border border-border-subtle/40 rounded-lg w-full animate-pulse flex items-center px-4">
            <div className="w-4 h-4 bg-bg-hover rounded-full mr-3" />
            <div className="h-3 bg-bg-hover rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'product-detail') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full animate-pulse">
        <div className="aspect-square bg-bg-surface border border-border-subtle rounded-2xl" />
        <div className="flex flex-col gap-4 py-4">
          <div className="h-4 bg-bg-surface rounded w-20" />
          <div className="h-8 bg-bg-surface rounded w-3/4" />
          <div className="h-4 bg-bg-surface rounded w-1/3" />
          <div className="h-6 bg-bg-surface rounded w-1/4 mt-2" />
          <div className="h-16 bg-bg-surface rounded w-full mt-4" />
          <div className="flex gap-4 mt-6">
            <div className="h-12 bg-bg-surface rounded w-1/2" />
            <div className="h-12 bg-bg-surface rounded w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full animate-pulse">
      {items.map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="h-4 bg-bg-surface rounded w-1/3" />
          <div className="h-3 bg-bg-surface rounded w-full" />
          <div className="h-3 bg-bg-surface rounded w-5/6" />
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
