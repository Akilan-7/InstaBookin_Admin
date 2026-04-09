import { bookings, nurseApplications, chartData, serviceStats } from '../data/mockData'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts'
import { CalendarCheck, Users, IndianRupee, Clock, TrendingUp, ArrowUpRight } from 'lucide-react'

const STATUS_COLORS = {
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  completed: 'bg-green-500/10 text-green-400 border-green-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const PIE_COLORS = ['#f97316', '#fb923c', '#fdba74', '#fed7aa', '#fff7ed']

const stats = [
  { label: 'Total Bookings', value: '89', change: '+14%', icon: CalendarCheck, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { label: 'Active Nurses', value: '47', change: '+3', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Revenue (Apr)', value: '₹1.06L', change: '+18%', icon: IndianRupee, color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'Pending Reviews', value: '12', change: '2 urgent', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1e2230] border border-white/10 rounded-xl px-4 py-3 text-sm">
        <p className="text-gray-400 mb-1">{label}</p>
        <p className="text-orange-400 font-semibold">₹{payload[0]?.value?.toLocaleString()}</p>
        <p className="text-blue-400">{payload[1]?.value} bookings</p>
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const recentBookings = bookings.slice(0, 5)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#161922] border border-white/5 rounded-2xl p-5 flex items-start justify-between hover:border-white/10 transition-all">
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">{s.label}</p>
              <p className="font-display text-2xl font-bold text-white">{s.value}</p>
              <span className="inline-flex items-center gap-1 text-xs text-green-400 mt-1.5">
                <TrendingUp className="w-3 h-3" /> {s.change}
              </span>
            </div>
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="xl:col-span-2 bg-[#161922] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-semibold text-white text-base">Revenue & Bookings</h3>
              <p className="text-gray-500 text-xs mt-0.5">Last 6 months</p>
            </div>
            <span className="text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full">Monthly</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bookGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} yAxisId="rev" orientation="left" tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <YAxis yAxisId="book" orientation="right" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area yAxisId="rev" type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} fill="url(#revGrad)" />
              <Area yAxisId="book" type="monotone" dataKey="bookings" stroke="#60a5fa" strokeWidth={2} fill="url(#bookGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Services pie */}
        <div className="bg-[#161922] border border-white/5 rounded-2xl p-6">
          <h3 className="font-display font-semibold text-white text-base mb-1">Services Split</h3>
          <p className="text-gray-500 text-xs mb-4">By booking count</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={serviceStats} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {serviceStats.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v, n) => [`${v}%`, n]}
                contentStyle={{ background: '#1e2230', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: '#9ca3af' }}
                itemStyle={{ color: '#f97316' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {serviceStats.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-400">{s.name}</span>
                </div>
                <span className="text-gray-300 font-medium">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent bookings */}
      <div className="bg-[#161922] border border-white/5 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h3 className="font-display font-semibold text-white text-base">Recent Bookings</h3>
          <a href="/bookings" className="flex items-center gap-1 text-xs text-orange-400 hover:text-orange-300 transition-colors">
            View all <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['ID', 'Patient', 'Service', 'Nurse', 'Date', 'Amount', 'Status'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 uppercase tracking-wider px-6 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b, i) => (
                <tr key={b.id} className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${i === recentBookings.length - 1 ? 'border-none' : ''}`}>
                  <td className="px-6 py-4 text-orange-400 font-mono text-xs">{b.id}</td>
                  <td className="px-6 py-4 text-gray-200 font-medium">{b.patient}</td>
                  <td className="px-6 py-4 text-gray-400">{b.service}</td>
                  <td className="px-6 py-4 text-gray-400">{b.nurse}</td>
                  <td className="px-6 py-4 text-gray-400 text-xs">{b.date}</td>
                  <td className="px-6 py-4 text-gray-200 font-medium">₹{b.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded-lg text-xs border capitalize ${STATUS_COLORS[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
