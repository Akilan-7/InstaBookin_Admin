// Base API utility — replace BASE_URL with your Express backend URL
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getToken = () => {
  const admin = localStorage.getItem('ib_admin')
  return admin ? JSON.parse(admin).token : null
}

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
})

export const api = {
  // Auth
  login: (email, password) =>
    fetch(`${BASE_URL}/admin/login`, { method: 'POST', headers: headers(), body: JSON.stringify({ email, password }) }).then(r => r.json()),

  // Bookings
  getBookings: () =>
    fetch(`${BASE_URL}/bookings`, { headers: headers() }).then(r => r.json()),

  updateBookingStatus: (id, status) =>
    fetch(`${BASE_URL}/bookings/${id}/status`, { method: 'PATCH', headers: headers(), body: JSON.stringify({ status }) }).then(r => r.json()),

  // Nurse applications
  getNurseApplications: () =>
    fetch(`${BASE_URL}/nurses/applications`, { headers: headers() }).then(r => r.json()),

  updateApplicationStatus: (id, status) =>
    fetch(`${BASE_URL}/nurses/applications/${id}/status`, { method: 'PATCH', headers: headers(), body: JSON.stringify({ status }) }).then(r => r.json()),

  // Dashboard stats
  getDashboardStats: () =>
    fetch(`${BASE_URL}/admin/stats`, { headers: headers() }).then(r => r.json()),
}
