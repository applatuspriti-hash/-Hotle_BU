import { weeklyRevenue } from '@/data/analytics'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '@/lib/utils'

export default function RevenueSparkline() {
  return (
    <ResponsiveContainer width="100%" height={80}>
      <AreaChart data={weeklyRevenue} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#C9A961" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#C9A961" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#0E132066' }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip
          formatter={(v) => [formatCurrency(v), 'Revenue']}
          contentStyle={{ fontSize: 12, background: '#0E1320', border: 'none', borderRadius: 6, color: '#fff' }}
          itemStyle={{ color: '#C9A961' }}
          cursor={{ stroke: '#C9A961', strokeWidth: 1, strokeDasharray: '4 2' }}
        />
        <Area type="monotone" dataKey="revenue" stroke="#C9A961" strokeWidth={1.5} fill="url(#goldGrad)" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
