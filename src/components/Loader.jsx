import React from 'react';

const Loader = ({ size = 6 }) => (
  <div className="flex items-center justify-center py-8">
    <div
      className={`animate-spin rounded-full h-${size * 4} w-${size * 4} border-t-4 border-b-4 border-blue-600`}
      role="status"
    />
  </div>
);

export default Loader;
