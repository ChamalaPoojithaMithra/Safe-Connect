
const stats = [
  { title: 'Registered Families', value: '250', color: 'text-blue-600' },
  { title: 'Total Members', value: '780', color: 'text-purple-600' },
  { title: 'Active BLE Devices', value: '620', color: 'text-green-600' },
  { title: 'Missing Cases', value: '12', color: 'text-red-600' },
  { title: 'Found Persons', value: '18', color: 'text-orange-600' },
  { title: 'Families Reunited', value: '9', color: 'text-emerald-600' },
]

const alerts = [
  { message: 'Missing person reported near Main Ghat', priority: 'High' },
  { message: 'BLE device not detected in Zone 3', priority: 'Medium' },
  { message: 'New found-person report submitted', priority: 'High' },
]

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">
        Admin Dashboard
      </h1>
      <p className="mb-6 text-slate-600">
        Overall SAFEConnect event monitoring and management.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <div key={item.title} className="rounded-xl bg-white p-5 shadow">
            <p className="text-slate-500">{item.title}</p>
            <h2 className={`mt-2 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-5 shadow">
          <h2 className="mb-4 text-xl font-semibold">Important Alerts</h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className="rounded-lg border p-4">
                <p className="font-medium">{alert.message}</p>
                <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm ${
                  alert.priority === 'High'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {alert.priority} Priority
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-white p-5 shadow">
          <h2 className="mb-4 text-xl font-semibold">System Status</h2>
          <div className="space-y-4">
            {[
              ['BLE Monitoring', 'Demo Active'],
              ['Helpdesk Services', 'Available'],
              ['CCTV AI Review', 'Awaiting Integration'],
              ['Volunteer Network', 'Awaiting Integration'],
              ['Database Connection', 'Awaiting Backend'],
            ].map(([name, status]) => (
              <div key={name} className="flex items-center justify-between border-b pb-3">
                <span className="font-medium">{name}</span>
                <span className="text-sm text-slate-500">{status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Demonstration dashboard with sample values. Live statistics and alerts
        will be connected to the backend later.
      </p>
    </div>
  )
}

export default AdminDashboard
