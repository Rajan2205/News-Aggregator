/**
 * Skeleton Loader Component
 * Premium loading state with animated skeleton
 */

import React from 'react';
import './SkeletonLoader.css';

export const NewsCardSkeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton skeleton-badge"></div>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-title-short"></div>
        <div className="skeleton skeleton-description"></div>
        <div className="skeleton skeleton-description-short"></div>
        <div className="skeleton-footer">
          <div className="skeleton skeleton-button"></div>
          <div className="skeleton skeleton-button-small"></div>
        </div>
      </div>
    </div>
  );
};

export const NewsFeedSkeleton = ({ count = 6 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <NewsCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default NewsCardSkeleton;
