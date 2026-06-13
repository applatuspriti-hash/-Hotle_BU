import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { occupancyTrend, revenueByDepartment, bookingSources } from '@/data/analytics'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#C9A961', '#5C8A6E', '#3E6E7E', '#B07D3A', '#9E4B4B', '#6B7A8D', '#C9A961']

export function OccupancyTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={occupancyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#C9A961" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#C9A961" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#0E132066' }} axisLine={false} tickLine={false} interval={4} />
        <YAxis tick={{ fontSize: 10, fill: '#0E132066' }} axisLine={false} tickLine={false} domain={[50, 100]} tickFormatter={v => `${v}%`} />
        <Tooltip
          formatter={(v) => [`${v}%`, 'Occupancy']}
          contentStyle={{ fontSize: 12, background: '#0E1320', border: 'none', borderRadius: 6, color: '#fff' }}
          itemStyle={{ color: '#C9A961' }}
        />
        <Area type="monotone" dataKey="occupancy" stroke="#C9A961" strokeWidth={2} fill="url(#occGrad)" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function DepartmentRevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={revenueByDepartment} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis dataKey="department" tick={{ fontSize: 10, fill: '#0E132066' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 10, fill: '#0E132066' }} axisLine={false} tickLine={false} tickFormatter={v => `€${(v/1000).toFixed(0)}k`} />
        <Tooltip
          formatter={(v) => [formatCurrency(v), 'Revenue']}
          contentStyle={{ fontSize: 12, background: '#0E1320', border: 'none', borderRadius: 6, color: '#fff' }}
          itemStyle={{ color: '#C9A961' }}
        />
        <Bar dataKey="revenue" fill="#C9A961" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function BookingSourceChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={bookingSources}
          dataKey="share"
          nameKey="source"
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          strokeWidth={0}
        >
          {bookingSources.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.85} />
          ))}
        </Pie>
        <Tooltip
          formatter={(v, name) => [`${v}%`, name]}
          contentStyle={{ fontSize: 12, background: '#0E1320', border: 'none', borderRadius: 6, color: '#fff' }}
        />
        <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
