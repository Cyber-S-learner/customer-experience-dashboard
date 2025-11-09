import React from 'react';

const TopIssues = ({ issues = [] }) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="text-sm text-gray-500 mb-2">Top Reported Issues</h3>
      <ul className="space-y-2">
        {issues.map((it) => (
          <li key={it.id} className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-800">{it.title}</div>
              <div className="text-xs text-gray-500">{it.count} reports</div>
            </div>
            <div className="text-sm font-semibold text-gray-700">{it.count}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopIssues;
