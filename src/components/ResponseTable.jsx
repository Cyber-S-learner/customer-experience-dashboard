import React from 'react';

const RatingBadge = ({ rating }) => {
  const colors = ['bg-red-500', 'bg-orange-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'];
  return <span className={`text-white px-2 py-1 rounded ${colors[Math.max(0, Math.min(4, rating - 1))]}`}>{rating}</span>;
};

const ResponseTable = ({ data = [], compact = false }) => {
  if (!data || data.length === 0) return <div className="p-4">No responses found.</div>;

  return (
    <div className="bg-white shadow rounded-xl overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Date</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Rating</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Comment</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((r) => (
            <tr key={r.id} className={compact ? 'text-sm' : ''}>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{r.date}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <RatingBadge rating={r.rating} />
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{r.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResponseTable;
