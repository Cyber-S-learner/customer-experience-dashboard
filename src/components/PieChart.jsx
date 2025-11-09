import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#F97316', '#EF4444'];

const PieChartComponent = ({ data }) => (
  <div className="bg-white shadow rounded-xl p-4">
    <h3 className="text-sm text-gray-500 mb-2">Rating Distribution</h3>
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie dataKey="value" data={data} cx="50%" cy="50%" outerRadius={70} fill="#8884d8" label={false}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="mt-3 flex flex-col space-y-1">
      {data.map((d) => (
        <div key={d.name} className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full" style={{ background: COLORS[data.indexOf(d) % COLORS.length] }} />
            <span>{d.name}</span>
          </div>
          <div className="font-medium">{d.value}</div>
        </div>
      ))}
    </div>
  </div>
);

export default PieChartComponent;
