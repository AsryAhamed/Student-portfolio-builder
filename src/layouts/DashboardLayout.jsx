import { Outlet } from 'react-router-dom'
import DashboardNavbar from '../components/DashboardNavbar'
import Sidebar from '../components/Sidebar'

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <DashboardNavbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 ml-64">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout