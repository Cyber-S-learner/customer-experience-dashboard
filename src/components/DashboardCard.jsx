import React from 'react';

const DashboardCard = ({ title, value, subtitle, children }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm text-gray-500">{title}</h3>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className="ml-4">{children}</div>
      </div>
    </div>
  );
};

export default DashboardCard;
