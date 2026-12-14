
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '🏠' },
  { name: 'Family Registration', path: '/families', icon: '👨‍👩‍👧‍👦' },
  { name: 'BLE Monitoring', path: '/ble-monitoring', icon: '📡' },
  { name: 'Missing Reports', path: '/missing-reports', icon: '🔍' },
  { name: 'Found Reports', path: '/found-reports', icon: '🧍' },
  { name: 'Offline Sync', path: '/offline-sync', icon: '🔄' },
  { name: 'Helpdesk', path: '/helpdesk', icon: '🖥️' },
  { name: 'Admin Dashboard', path: '/admin', icon: '📊' },
  { name: 'Event Map', path: '/event-map', icon: '🗺️' },
  { name: 'CCTV Review', path: '/cctv-review', icon: '📹' },
  { name: 'Volunteer Dashboard', path: '/volunteers', icon: '🙋' },
  { name: 'Safe Point', path: '/safe-point', icon: '🛟' },
]

function Sidebar() {
  return (
    <aside className="min-h-screen w-64 bg-slate-900 p-5 text-white">
      <h1 className="mb-8 text-2xl font-bold text-blue-400">
        SAFEConnect
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
