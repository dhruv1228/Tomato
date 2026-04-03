import React from 'react';
import { cn } from '../../utils/cn';

export const LoadingSkeleton = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200 dark:bg-gray-700/50 rounded-md",
        className
      )}
      {...props}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-surface rounded-xl overflow-hidden shadow-sm border border-border">
      <LoadingSkeleton className="w-full h-48 rounded-none" />
      <div className="p-4 space-y-3">
        <LoadingSkeleton className="w-3/4 h-6" />
        <LoadingSkeleton className="w-1/2 h-4" />
        <div className="flex justify-between items-center pt-2 mt-2 border-t border-border">
          <LoadingSkeleton className="w-1/4 h-4" />
          <LoadingSkeleton className="w-1/4 h-8 rounded-full" />
        </div>
      </div>
    </div>
  );
};
