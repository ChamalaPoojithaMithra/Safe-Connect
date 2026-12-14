
const devices = [
  {
    id: 'BLE-001',
    member: 'Ravi Kumar',
    family: 'FAM-1001',
    zone: 'Main Ghat',
    receiver: 'ESP32-R01',
    signal: '-55 dBm',
    time: '10:30 AM',
    status: 'Active',
  },
  {
    id: 'BLE-002',
    member: 'Sita Devi',
    family: 'FAM-1001',
    zone: 'North Ghat',
    receiver: 'ESP32-R02',
    signal: '-72 dBm',
    time: '10:25 AM',
    status: 'Active',
  },
  {
    id: 'BLE-003',
    member: 'Arjun Kumar',
    family: 'FAM-1002',
    zone: 'Unknown',
    receiver: 'Not detected',
    signal: '--',
    time: '09:45 AM',
    status: 'Not Detected',
  },
]

function BLEMonitoring() {
  const active = devices.filter((d) => d.status === 'Active').length
  const notDetected = devices.filter((d) => d.status === 'Not Detected').length

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <h1 className="text-3xl font-bold text-slate-800">
        BLE Monitoring Dashboard
      </h1>
      <p className="mt-2 text-slate-500">
        Monitor registered wristbands and their latest detections.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Registered Devices</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-700">
            {devices.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Active Devices</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {active}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Not Detected</p>
          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {notDetected}
          </h2>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Registered BLE Wristbands
        </h2>

        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-3">Device ID</th>
              <th className="p-3">Member</th>
              <th className="p-3">Family ID</th>
              <th className="p-3">Last Zone</th>
              <th className="p-3">Receiver</th>
              <th className="p-3">Signal</th>
              <th className="p-3">Last Detected</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {devices.map((device) => (
              <tr key={device.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{device.id}</td>
                <td className="p-3">{device.member}</td>
                <td className="p-3">{device.family}</td>
                <td className="p-3">{device.zone}</td>
                <td className="p-3">{device.receiver}</td>
                <td className="p-3">{device.signal}</td>
                <td className="p-3">{device.time}</td>
                <td className="p-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      device.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {device.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Demonstration data only. Live ESP32 receiver data will be connected through the backend.
      </p>
    </div>
  )
}

export default BLEMonitoring
