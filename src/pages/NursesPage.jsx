import { useState } from 'react'
import { nurseApplications as initialApps } from '../data/mockData'
import { Search, CheckCircle, XCircle, Clock, Phone, MapPin, GraduationCap, Briefcase } from 'lucide-react'

const STATUS_STYLES = {
  approved: 'bg-green-500/10 text-green-400 border-green-500/20',
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const ALL_STATUSES = ['all', 'pending', 'approved', 'rejected']

function Avatar({ name }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const colors = ['bg-orange-500/20 text-orange-300', 'bg-blue-500/20 text-blue-300', 'bg-purple-500/20 text-purple-300', 'bg-green-500/20 text-green-300']
  const color = colors[name.charCodeAt(0) % colors.length]
  return (
    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-sm font-bold shrink-0`}>
      {initials}
    </div>
  )
}

export default function NursesPage() {
  const [applications, setApplications] = useState(initialApps)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = applications.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.specialization.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateStatus = (id, status) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a))
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }))
  }

  const counts = ALL_STATUSES.reduce((acc, s) => {
    acc[s] = s === 'all' ? applications.length : applications.filter(a => a.status === s).length
    return acc
  }, {})

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending Review', count: counts.pending, color: 'text-yellow-400', bg: 'bg-yellow-500/10', icon: Clock },
          { label: 'Approved', count: counts.approved, color: 'text-green-400', bg: 'bg-green-500/10', icon: CheckCircle },
          { label: 'Rejected', count: counts.rejected, color: 'text-red-400', bg: 'bg-red-500/10', icon: XCircle },
        ].map(s => (
          <div key={s.label} className="bg-[#161922] border border-white/5 rounded-2xl p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{s.count}</p>
              <p className="text-gray-500 text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-[#161922] border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, specialization, city..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-orange-500/40 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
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
        {/* Cards grid */}
        <div className={`transition-all ${selected ? 'flex-1' : 'w-full'}`}>
          {filtered.length === 0 ? (
            <div className="bg-[#161922] border border-white/5 rounded-2xl py-16 text-center text-gray-500">
              No applications found
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filtered.map(a => (
                <div
                  key={a.id}
                  onClick={() => setSelected(selected?.id === a.id ? null : a)}
                  className={`bg-[#161922] border rounded-2xl p-5 cursor-pointer transition-all hover:border-white/15 ${
                    selected?.id === a.id ? 'border-orange-500/30 bg-orange-500/5' : 'border-white/5'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={a.name} />
                      <div>
                        <p className="text-gray-100 font-semibold text-sm">{a.name}</p>
                        <p className="text-orange-400 text-xs mt-0.5">{a.specialization}</p>
                      </div>
                    </div>
                    <span className={`inline-block px-2.5 py-1 rounded-lg text-xs border capitalize ${STATUS_STYLES[a.status]}`}>
                      {a.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <MapPin className="w-3 h-3 text-gray-600" /> {a.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Briefcase className="w-3 h-3 text-gray-600" /> {a.experience}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <GraduationCap className="w-3 h-3 text-gray-600" /> {a.education}
                    </div>
                    <div className="text-gray-500">Applied: {a.applied}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-72 shrink-0 bg-[#161922] border border-white/5 rounded-2xl p-5 self-start sticky top-6 space-y-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={selected.name} />
                <div>
                  <p className="font-display font-semibold text-white text-base">{selected.name}</p>
                  <p className="text-orange-400 text-xs mt-0.5">{selected.id}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-white transition-colors">
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {[
                ['Specialization', selected.specialization],
                ['Experience', selected.experience],
                ['Education', selected.education],
                ['Location', selected.location],
                ['Applied On', selected.applied],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="text-gray-200 font-medium text-right max-w-[140px]">{val}</span>
                </div>
              ))}
            </div>

            <a
              href={`tel:${selected.phone}`}
              className="flex items-center gap-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-300 transition-all"
            >
              <Phone className="w-4 h-4 text-orange-400" /> {selected.phone}
            </a>

            <div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border capitalize ${STATUS_STYLES[selected.status]}`}>
                {selected.status}
              </span>
            </div>

            {selected.status === 'pending' && (
              <div className="space-y-2 pt-2 border-t border-white/5">
                <p className="text-xs text-gray-500 uppercase tracking-widest">Action</p>
                <button
                  onClick={() => updateStatus(selected.id, 'approved')}
                  className="w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 rounded-xl py-2 text-sm font-medium transition-all"
                >
                  Approve Application
                </button>
                <button
                  onClick={() => updateStatus(selected.id, 'rejected')}
                  className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl py-2 text-sm font-medium transition-all"
                >
                  Reject Application
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
