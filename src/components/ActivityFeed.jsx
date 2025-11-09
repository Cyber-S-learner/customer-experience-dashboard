import React from 'react';

const ActivityFeed = ({ activities = [] }) => (
  <div className="bg-white shadow rounded-xl p-4">
    <h3 className="text-sm text-gray-500 mb-2">Recent Activity</h3>
    <ul className="space-y-2 text-sm text-gray-700">
      {activities.map((a) => (
        <li key={a.id} className="flex items-start space-x-3">
          <div className="text-xs text-gray-400 w-24">{a.time}</div>
          <div>{a.text}</div>
        </li>
      ))}
    </ul>
  </div>
);

export default ActivityFeed;
