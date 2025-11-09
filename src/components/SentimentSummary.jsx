import React from 'react';

const SentimentSummary = ({ sentiment = { positive: 0, neutral: 0, negative: 0 } }) => {
  const total = sentiment.positive + sentiment.neutral + sentiment.negative || 1;
  const items = [
    { key: 'positive', label: 'Positive', color: 'bg-green-100', value: sentiment.positive },
    { key: 'neutral', label: 'Neutral', color: 'bg-yellow-100', value: sentiment.neutral },
    { key: 'negative', label: 'Negative', color: 'bg-red-100', value: sentiment.negative },
  ];

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="text-sm text-gray-500 mb-2">Sentiment</h3>
      <div className="grid grid-cols-3 gap-2">
        {items.map((it) => (
          <div key={it.key} className="p-3 rounded-md text-center">
            <div className={`${it.color} inline-block px-2 py-1 rounded-full`}></div>
            <div className="text-sm font-semibold mt-2">{it.value}</div>
            <div className="text-xs text-gray-500">{Math.round((it.value / total) * 100)}%</div>
            <div className="text-xs text-gray-400">{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SentimentSummary;
