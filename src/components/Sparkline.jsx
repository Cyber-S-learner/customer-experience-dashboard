import React from 'react';

// Provide a tiny fallback/simple SVG sparkline (no external deps) to avoid runtime issues
const SimpleSpark = ({ data = [], color = '#2563eb', strokeWidth = 2 }) => {
  if (!data || data.length === 0) return null;
  const w = 120;
  const h = 30;
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = max - min || 1;
  const points = data
    .map((d, i) => `${(i / (data.length - 1)) * w},${h - ((d.value - min) / range) * h}`)
    .join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline fill="none" stroke={color} strokeWidth={strokeWidth} points={points} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Sparkline = ({ data = [], color = '#2563eb' }) => {
  return <SimpleSpark data={data.map((d) => ({ value: d.value ?? d.avg ?? d.count }))} color={color} />;
};

export default Sparkline;
