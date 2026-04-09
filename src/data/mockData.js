export const bookings = [
  { id: 'BK001', patient: 'Arjun Sharma', service: 'Home Nursing', nurse: 'Priya Nair', date: '2026-04-08', time: '09:00 AM', location: 'Coimbatore', status: 'confirmed', amount: 1200 },
  { id: 'BK002', patient: 'Meena Iyer', service: 'Physiotherapy', nurse: 'Divya Menon', date: '2026-04-08', time: '11:00 AM', location: 'Chennai', status: 'pending', amount: 900 },
  { id: 'BK003', patient: 'Ravi Kumar', service: 'Elder Care', nurse: 'Anitha R', date: '2026-04-07', time: '02:00 PM', location: 'Bangalore', status: 'completed', amount: 1500 },
  { id: 'BK004', patient: 'Sunita Devi', service: 'Child Care', nurse: 'Kavitha S', date: '2026-04-07', time: '10:00 AM', location: 'Coimbatore', status: 'cancelled', amount: 800 },
  { id: 'BK005', patient: 'Vijay Anand', service: 'Post-Op Care', nurse: 'Rekha P', date: '2026-04-06', time: '08:00 AM', location: 'Madurai', status: 'confirmed', amount: 2000 },
  { id: 'BK006', patient: 'Lakshmi G', service: 'Home Nursing', nurse: 'Saranya K', date: '2026-04-06', time: '04:00 PM', location: 'Trichy', status: 'completed', amount: 1100 },
  { id: 'BK007', patient: 'Karthik M', service: 'Orthopedic Care', nurse: 'Usha Rani', date: '2026-04-05', time: '03:00 PM', location: 'Salem', status: 'pending', amount: 1800 },
]

export const nurseApplications = [
  { id: 'NA001', name: 'Deepa Krishnan', specialization: 'ICU / Critical Care', experience: '6 years', location: 'Coimbatore', education: 'B.Sc Nursing', applied: '2026-04-07', status: 'pending', phone: '+91 98765 43210' },
  { id: 'NA002', name: 'Shalini Mohan', specialization: 'Pediatric Care', experience: '3 years', location: 'Chennai', education: 'GNM', applied: '2026-04-06', status: 'approved', phone: '+91 87654 32109' },
  { id: 'NA003', name: 'Revathi S', specialization: 'Physiotherapy', experience: '5 years', location: 'Bangalore', education: 'BPT', applied: '2026-04-05', status: 'pending', phone: '+91 76543 21098' },
  { id: 'NA004', name: 'Nithya P', specialization: 'Elder Care', experience: '8 years', location: 'Madurai', education: 'B.Sc Nursing', applied: '2026-04-04', status: 'rejected', phone: '+91 65432 10987' },
  { id: 'NA005', name: 'Bhavani R', specialization: 'Post-Op Nursing', experience: '4 years', location: 'Trichy', education: 'GNM', applied: '2026-04-03', status: 'approved', phone: '+91 54321 09876' },
]

export const chartData = [
  { month: 'Nov', bookings: 38, revenue: 45600 },
  { month: 'Dec', bookings: 52, revenue: 62400 },
  { month: 'Jan', bookings: 61, revenue: 73200 },
  { month: 'Feb', bookings: 45, revenue: 54000 },
  { month: 'Mar', bookings: 78, revenue: 93600 },
  { month: 'Apr', bookings: 89, revenue: 106800 },
]

export const serviceStats = [
  { name: 'Home Nursing', value: 38 },
  { name: 'Elder Care', value: 24 },
  { name: 'Physiotherapy', value: 18 },
  { name: 'Child Care', value: 12 },
  { name: 'Post-Op Care', value: 8 },
]
