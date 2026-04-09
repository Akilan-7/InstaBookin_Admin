import { Bell, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Header({ title }) {
  const { admin } = useAuth()

  return (
    <header className="h-16 bg-[#0f1117]/80 backdrop-blur border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-30">
      <h1 className="font-display text-lg font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-orange-500/40 w-52 transition-all"
          />
        </div>
        <button className="relative w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 text-xs font-bold">
            {admin?.name?.[0] ?? 'A'}
          </div>
          <span className="text-sm text-gray-300 hidden md:block">{admin?.name ?? 'Admin'}</span>
        </div>
      </div>
    </header>
  )
}
