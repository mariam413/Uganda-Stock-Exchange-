import React, { useState } from 'react';
import { PricePoint, Timeframe } from '../types';

interface InteractiveChartProps {
  history: Record<Timeframe, PricePoint[]>;
  currentPrice: number;
  previousClose: number;
  selectedTimeframe: Timeframe;
  onTimeframeChange: (tf: Timeframe) => void;
}

export const InteractiveChart: React.FC<InteractiveChartProps> = ({
  history,
  currentPrice,
  previousClose,
  selectedTimeframe,
  onTimeframeChange,
}) => {
  const [hoveredPoint, setHoveredPoint] = useState<PricePoint | null>(null);

  const points = history[selectedTimeframe] || [];
  if (points.length === 0) return null;

  const prices = points.map((p) => p.price);
  const minPrice = Math.min(...prices, previousClose) * 0.995;
  const maxPrice = Math.max(...prices, previousClose) * 1.005;
  const range = maxPrice - minPrice || 1;

  const width = 360;
  const height = 180;
  const paddingY = 20;
  const paddingX = 10;

  // Convert data points to SVG coordinates
  const svgPoints = points.map((p, idx) => {
    const x = paddingX + (idx / (points.length - 1)) * (width - 2 * paddingX);
    const y = height - paddingY - ((p.price - minPrice) / range) * (height - 2 * paddingY);
    return { x, y, point: p };
  });

  // Calculate SVG line path
  const linePath = svgPoints.reduce((acc, curr, idx) => {
    return `${acc} ${idx === 0 ? 'M' : 'L'} ${curr.x.toFixed(1)},${curr.y.toFixed(1)}`;
  }, '');

  // Calculate closed gradient area path
  const firstX = svgPoints[0]?.x || paddingX;
  const lastX = svgPoints[svgPoints.length - 1]?.x || width - paddingX;
  const areaPath = `${linePath} L ${lastX},${height} L ${firstX},${height} Z`;

  // Calculate dashed baseline Y for previous close
  const baselineY =
    height - paddingY - ((previousClose - minPrice) / range) * (height - 2 * paddingY);

  const isPositive = currentPrice >= points[0].price;
  const strokeColor = isPositive ? '#10B981' : '#EF4444'; // Emerald green vs Red
  const gradientId = `chart-gradient-${selectedTimeframe}`;

  const timeframes: Timeframe[] = ['1H', '24H', '1W', '1M', '1Y', 'ALL'];

  const displayedPoint = hoveredPoint || points[points.length - 1];

  return (
    <div className="w-full bg-white rounded-2xl p-4 shadow-xs border border-slate-100 my-3">
      {/* Dynamic Price & Hover Indicator */}
      <div className="flex justify-between items-baseline mb-2">
        <div>
          <p className="text-xs text-slate-400 font-medium">
            {hoveredPoint ? `Price at ${hoveredPoint.timestamp}` : `Current Market Price`}
          </p>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            UGX {displayedPoint.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        {hoveredPoint && (
          <button
            onClick={() => setHoveredPoint(null)}
            className="text-xs text-blue-600 font-semibold hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* SVG Canvas Chart */}
      <div className="relative w-full overflow-hidden select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible cursor-crosshair"
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Reference Previous Close Baseline */}
          {baselineY >= paddingY && baselineY <= height - paddingY && (
            <line
              x1={paddingX}
              y1={baselineY}
              x2={width - paddingX}
              y2={baselineY}
              stroke="#94A3B8"
              strokeDasharray="3 3"
              strokeWidth="1.2"
              opacity="0.6"
            />
          )}

          {/* Gradient Fill under curve */}
          <path d={areaPath} fill={`url(#${gradientId})`} />

          {/* Royal Blue Main Trend Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Touch/Hover Crosshair and Interactive circles */}
          {svgPoints.map((item, i) => (
            <g key={i}>
              {/* Invisible touch target */}
              <rect
                x={item.x - 12}
                y={0}
                width={24}
                height={height}
                fill="transparent"
                onMouseEnter={() => setHoveredPoint(item.point)}
                onTouchStart={() => setHoveredPoint(item.point)}
              />

              {/* Active hover node */}
              {hoveredPoint?.timestamp === item.point.timestamp && (
                <g>
                  <line
                    x1={item.x}
                    y1={paddingY}
                    x2={item.x}
                    y2={height - paddingY}
                    stroke="#2563eb"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r="5"
                    fill="#2563eb"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Timeframe selector buttons as in reference design */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
        {timeframes.map((tf) => {
          const isActive = tf === selectedTimeframe;
          return (
            <button
              key={tf}
              onClick={() => {
                onTimeframeChange(tf);
                setHoveredPoint(null);
              }}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs scale-105'
                  : 'text-slate-400 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tf}
            </button>
          );
        })}
      </div>
    </div>
  );
};
