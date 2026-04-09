import { useState } from 'react'
import { bookings as initialBookings } from '../data/mockData'
import { Search, Filter, Eye, CheckCircle, XCircle, Clock } from 'lucide-react'

const STATUS_STYLES = {
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  completed: 'bg-green-500/10 text-green-400 border-green-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const STATUS_ICONS = {
  confirmed: CheckCircle,
  pending: Clock,
  completed: CheckCircle,
  cancelled: XCircle,
}

const ALL_STATUSES = ['all', 'pending', 'confirmed', 'completed', 'cancelled']

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = bookings.filter(b => {
    const matchSearch = b.patient.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.service.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || b.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }))
  }

  const counts = ALL_STATUSES.reduce((acc, s) => {
    acc[s] = s === 'all' ? bookings.length : bookings.filter(b => b.status === s).length
    return acc
  }, {})

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Filters bar */}
      <div className="bg-[#161922] border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by patient, ID, service..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-orange-500/40 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-gray-500" />
          {ALL_STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border ${
                statusFilter === s
                  ? 'bg-orange-500/15 text-orange-400 border-orange-500/30'
                  : 'text-gray-400 border-white/10 hover:border-white/20 hover:text-gray-300'
              }`}
            >
              {s} <span className="opacity-60 ml-1">({counts[s]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-5">
        {/* Table */}
        <div className={`bg-[#161922] border border-white/5 rounded-2xl overflow-hidden transition-all ${selected ? 'flex-1' : 'w-full'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Booking ID', 'Patient', 'Service', 'Date & Time', 'Amount', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3.5 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-gray-500">No bookings found</td>
                  </tr>
                ) : filtered.map((b, i) => {
                  const Icon = STATUS_ICONS[b.status]
                  return (
                    <tr
                      key={b.id}
                      onClick={() => setSelected(selected?.id === b.id ? null : b)}
                      className={`border-b border-white/5 cursor-pointer transition-colors ${
                        selected?.id === b.id ? 'bg-orange-500/5' : 'hover:bg-white/[0.02]'
                      } ${i === filtered.length - 1 ? 'border-none' : ''}`}
                    >
                      <td className="px-5 py-4 text-orange-400 font-mono text-xs">{b.id}</td>
                      <td className="px-5 py-4 text-gray-200 font-medium whitespace-nowrap">{b.patient}</td>
                      <td className="px-5 py-4 text-gray-400 whitespace-nowrap">{b.service}</td>
                      <td className="px-5 py-4 text-gray-400 text-xs whitespace-nowrap">
                        <div>{b.date}</div>
                        <div className="text-gray-600">{b.time}</div>
                      </td>
                      <td className="px-5 py-4 text-gray-200 font-medium">₹{b.amount}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border capitalize ${STATUS_STYLES[b.status]}`}>
                          <Icon className="w-3 h-3" />
                          {b.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={e => { e.stopPropagation(); setSelected(selected?.id === b.id ? null : b) }}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-orange-400 hover:bg-orange-500/10 transition-all"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-72 shrink-0 bg-[#161922] border border-white/5 rounded-2xl p-5 self-start sticky top-6 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display font-semibold text-white text-base">{selected.patient}</p>
                <p className="text-orange-400 font-mono text-xs mt-0.5">{selected.id}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-white transition-colors">
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {[
                ['Service', selected.service],
                ['Assigned Nurse', selected.nurse],
                ['Location', selected.location],
                ['Date', selected.date],
                ['Time', selected.time],
                ['Amount', `₹${selected.amount}`],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="text-gray-200 font-medium text-right">{val}</span>
                </div>
              ))}
            </div>

            <div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border capitalize ${STATUS_STYLES[selected.status]}`}>
                {selected.status}
              </span>
            </div>

            {selected.status === 'pending' && (
              <div className="space-y-2 pt-2 border-t border-white/5">
                <p className="text-xs text-gray-500 uppercase tracking-widest">Update Status</p>
                <button
                  onClick={() => updateStatus(selected.id, 'confirmed')}
                  className="w-full bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl py-2 text-sm font-medium transition-all"
                >
                  Confirm Booking
                </button>
                <button
                  onClick={() => updateStatus(selected.id, 'cancelled')}
                  className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl py-2 text-sm font-medium transition-all"
                >
                  Cancel Booking
                </button>
              </div>
            )}
            {selected.status === 'confirmed' && (
              <div className="space-y-2 pt-2 border-t border-white/5">
                <p className="text-xs text-gray-500 uppercase tracking-widest">Update Status</p>
                <button
                  onClick={() => updateStatus(selected.id, 'completed')}
                  className="w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 rounded-xl py-2 text-sm font-medium transition-all"
                >
                  Mark Completed
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
