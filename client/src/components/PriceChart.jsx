import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatCompactPrice, formatPrice } from '../utils/formatPrice.js';

export default function PriceChart({ data = [], compact = false }) {
  const chartData = data.map((item) => ({
    ...item,
    displayPrice: Math.round(item.price / 100)
  }));

  return (
    <div className={compact ? 'h-20 w-full' : 'h-72 w-full'}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: compact ? 0 : 8 }}>
          {!compact && <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.28)" />}
          <XAxis
            dataKey="date"
            hide={compact}
            tick={{ fontSize: 12, fill: '#64748b' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            hide={compact}
            tickFormatter={(value) => formatCompactPrice(value * 100)}
            tick={{ fontSize: 12, fill: '#64748b' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            formatter={(value) => [formatPrice(value * 100), 'Price']}
            contentStyle={{
              borderRadius: 8,
              border: '1px solid rgba(148, 163, 184, 0.25)',
              boxShadow: '0 12px 30px rgba(15, 23, 42, 0.16)'
            }}
          />
          <Area
            type="monotone"
            dataKey="displayPrice"
            stroke="#2563EB"
            strokeWidth={compact ? 2 : 3}
            fill="url(#priceGradient)"
          />
          <defs>
            <linearGradient id="priceGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.36} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
