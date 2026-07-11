import React from 'react'
import { ResponsiveContainer, ComposedChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'

export default function ReportsChart({ data = [] }) {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 12, right: 18, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
          <Tooltip formatter={(value) => [value, 'Movimientos']} labelStyle={{ color: '#0f172a' }} />
          <Legend verticalAlign="top" height={32} wrapperStyle={{ paddingBottom: 6 }} />
          <Bar dataKey="entradas" barSize={24} fill="#fb923c" radius={[8, 8, 0, 0]} />
          <Bar dataKey="salidas" barSize={24} fill="#0f172a" radius={[8, 8, 0, 0]} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
