"use client";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
export default function Chart({ data, x, series, line }) {
  const C = line ? LineChart : BarChart;
  return (
    <div className="h-64 text-xs"><ResponsiveContainer><C data={data}>
      <CartesianGrid stroke="rgba(148,163,184,.14)" vertical={false} /><XAxis dataKey={x} stroke="#94A3B8" /><YAxis stroke="#94A3B8" width={55} allowDecimals={false} /><Tooltip cursor={{ fill: "rgba(148,163,184,.08)" }} contentStyle={{ background: "#162238", border: "1px solid #334155", borderRadius: 10 }} /><Legend />
      {series.map(([key, name, color]) => line
        ? <Line key={key} dataKey={key} name={name} stroke={color} strokeWidth={2} dot={false} />
        : <Bar key={key} dataKey={key} name={name} fill={color} radius={[4, 4, 0, 0]} />)}
    </C></ResponsiveContainer></div>);
}
