import React from 'react';

const CommentsList = ({ comments = [] }) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="text-sm text-gray-500 mb-2">Latest Comments</h3>
      <ul className="space-y-3">
        {comments.map((c) => (
          <li key={c.id} className="border border-gray-100 rounded p-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">{c.user}</div>
              <div className="text-xs text-gray-400">{c.date}</div>
            </div>
            <div className="mt-2 text-sm text-gray-700">{c.comment}</div>
            <div className="mt-2 text-xs text-gray-500">Rating: {c.rating}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommentsList;
