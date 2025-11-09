import React from 'react';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer } from 'recharts';

const ScoreGauge = ({ score = 4.2, max = 5 }) => {
  const percent = Math.round((score / max) * 100);
  const data = [{ name: 'CSAT', value: percent, fill: '#10B981' }];

  return (
    <div className="bg-white shadow rounded-xl p-4 text-center">
      <h3 className="text-sm text-gray-500 mb-2">CSAT Score</h3>
      <div style={{ width: '100%', height: 160 }}>
        <ResponsiveContainer>
          <RadialBarChart innerRadius="60%" outerRadius="100%" data={data} startAngle={180} endAngle={-180}>
            <RadialBar minAngle={15} background clockWise dataKey="value" />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2">
        <div className="text-2xl font-semibold">{score} / {max}</div>
        <div className="text-xs text-gray-500">{percent}% of max</div>
      </div>
    </div>
  );
};

export default ScoreGauge;
