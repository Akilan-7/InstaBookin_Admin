import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const titles = {
  '/': 'Dashboard',
  '/bookings': 'Bookings',
  '/nurses': 'Nurse Hiring',
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const title = titles[pathname] ?? 'Admin'

  return (
    <div className="flex min-h-screen bg-[#0f1117]">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Header title={title} />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
