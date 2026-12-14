
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import FamilyRegistration from './pages/FamilyRegistration'
import Sidebar from './components/Sidebar'
import BLEMonitoring from './pages/BLEMonitoring'
import MissingReports from './pages/MissingReports'
import FoundReports from './pages/FoundReports'
import Helpdesk from './pages/Helpdesk'
import AdminDashboard from './pages/AdminDashboard'
import EventMap from './pages/EventMap'
import CCTVReview from './pages/CCTVReview'
import VolunteerDashboard from './pages/VolunteerDashboard'
import SafePoint from './pages/SafePoint'
import OfflineSync from './pages/OfflineSync'
function MainLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/families" element={<FamilyRegistration />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
          <Route path="/ble-monitoring" element={<BLEMonitoring />} />
          <Route path="/missing-reports" element={<MissingReports />} />
          <Route path="/found-reports" element={<FoundReports />} />
          <Route path="/helpdesk" element={<Helpdesk />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/event-map" element={<EventMap />} />
          <Route path="/cctv-review" element={<CCTVReview />} />
          <Route path="/volunteers" element={<VolunteerDashboard />} />
          <Route path="/safe-point" element={<SafePoint />} />
          <Route path="/offline-sync" element={<OfflineSync />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

