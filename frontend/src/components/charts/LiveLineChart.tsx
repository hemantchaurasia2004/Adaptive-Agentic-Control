"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

type SeriesDef = { key: string; color: string; name: string };

export function LiveLineChart({
  data,
  title,
  series,
}: {
  data: Record<string, number | string>[];
  title: string;
  series: SeriesDef[];
}) {
  return (
    <div className="rounded-xl border border-cyan-900/50 bg-slate-950/70 p-3">
      <h3 className="mb-2 text-sm font-semibold text-cyan-200">{title}</h3>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid stroke="#123145" strokeDasharray="3 3" />
            <XAxis dataKey="t" stroke="#6aa9c7" tick={{ fontSize: 11 }} />
            <YAxis stroke="#6aa9c7" tick={{ fontSize: 11 }} />
            <Tooltip />
            {series.map((s) => (
              <Line key={s.key} type="monotone" dataKey={s.key} stroke={s.color} dot={false} name={s.name} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
