'use client';
import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'CLS-1', value: 22 },
  { name: 'CLS-2', value: 15 },
  { name: 'CLS-3', value: 27 },
  { name: 'CLS-4', value: 19 },
  { name: 'CLS-5', value: 30 },
  { name: 'CLS-6', value: 29 },
  { name: 'CLS-7', value: 32 },
];

export default function VerticalBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300} style={{pointerEvents: "none"}}>
      <BarChart data={data} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
        <XAxis dataKey="name" stroke="#5c6370" tick={{ fontSize: 12 }} />
        <YAxis stroke="#5c6370" tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ background: '#13161a', border: '1px solid #2a3038', borderRadius: 8 }}
          labelStyle={{ color: '#e8eaed' }}
        />
        <Bar
          dataKey="value"
          fill="#d8d0c8"
          radius={[6, 6, 0, 0]}
          animationBegin={300}
          animationDuration={800}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}