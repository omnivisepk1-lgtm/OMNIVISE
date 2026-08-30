import React, { useEffect, useMemo, useState } from 'react';

export function LiveChart({ data = [40, 55, 48, 70, 65, 85, 90], type = 'line', color = '#667eea', label = 'Live trend' }) {
  const [liveData, setLiveData] = useState(data);

  useEffect(() => {
    setLiveData(data);
  }, [data]);

  useEffect(() => {
    if (!data || data.length === 0) return undefined;

    const interval = setInterval(() => {
      setLiveData((prev) => {
        const base = Array.isArray(data) ? data : prev;
        return prev.map((value, index) => {
          const drift = Math.sin((Date.now() / 900) + index) * (index % 2 === 0 ? 4 : 6);
          const target = base[index] ?? value;
          return Math.max(8, Math.min(100, Number((target + drift).toFixed(1))));
        });
      });
    }, 2200);

    return () => clearInterval(interval);
  }, [data]);

  const safeData = liveData && liveData.length > 0 ? liveData : [0];
  const width = 320;
  const height = 120;
  const padding = 18;
  const max = Math.max(...safeData, 1);
  const min = Math.min(...safeData, 0);
  const range = max - min || 1;

  const points = useMemo(() =>
    safeData.map((value, index) => {
      const x = padding + (index * (width - padding * 2)) / Math.max(safeData.length - 1, 1);
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return { x, y, value };
    }), [safeData, min, range]);

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="live-chart-panel">
      <div className="chart-header">
        <span>{label}</span>
        <span className="chart-live">Live</span>
      </div>

      <svg className="live-chart-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
        {[0, 1, 2, 3].map((step) => {
          const y = padding + step * ((height - padding * 2) / 3);
          return <line key={step} x1={padding} y1={y} x2={width - padding} y2={y} stroke="rgba(102, 126, 234, 0.12)" strokeWidth="1" />;
        })}

        {type === 'bar' && points.map((point, index) => {
          const barHeight = height - padding - point.y;
          return (
            <rect
              key={index}
              x={point.x - 10}
              y={point.y}
              width={18}
              height={barHeight}
              rx={6}
              fill={color}
              opacity={0.75}
            />
          );
        })}

        {type !== 'bar' && (
          <>
            <path d={areaPath} fill={color} opacity="0.12" />
            <path d={linePath} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((point, index) => (
              <circle key={index} cx={point.x} cy={point.y} r="3.5" fill={color} />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
