
import { useEffect, useState } from 'react'
import {
  getAllOfflineReports,
  getPendingReports,
  type OfflineReport,
} from '../offline/offlineDB'

function OfflineSync() {
  const [reports, setReports] = useState<OfflineReport[]>([])
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [loading, setLoading] = useState(false)

  const loadReports = async () => {
    const data = await getAllOfflineReports()
    setReports(data)
  }

  useEffect(() => {
    const updateConnection = () => setIsOnline(navigator.onLine)

    window.addEventListener('online', updateConnection)
    window.addEventListener('offline', updateConnection)

    void loadReports()

    return () => {
      window.removeEventListener('online', updateConnection)
      window.removeEventListener('offline', updateConnection)
    }
  }, [])

  const syncReports = async () => {
    if (!isOnline) {
      alert('You are offline. Connect to the internet first.')
      return
    }

    setLoading(true)

    try {
      const pending = await getPendingReports()

      // Demo only: this does NOT upload to the backend.
      // Replace with the real API when Member 2 provides it.
      alert(`${pending.length} pending reports found.\n\nBackend upload is not connected yet.`)
    } catch (error) {
      console.error(error)
      alert('Unable to load pending reports.')
    } finally {
      setLoading(false)
      await loadReports()
    }
  }

  const pendingCount = reports.filter((r) => !r.synced).length
  const syncedCount = reports.filter((r) => r.synced).length

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Offline Sync
        </h1>

        <p className="mb-6 text-gray-500">
          View reports saved on this device.
        </p>

        <div className={`mb-6 rounded-lg p-4 font-semibold ${
          isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {isOnline ? '🟢 Internet Connected' : '🔴 You are Offline'}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Total Reports</p>
            <h2 className="text-3xl font-bold">{reports.length}</h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Pending Reports</p>
            <h2 className="text-3xl font-bold text-orange-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-gray-500">Synced Reports</p>
            <h2 className="text-3xl font-bold text-green-600">
              {syncedCount}
            </h2>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-gray-800">Stored Reports</h2>

          <button
            onClick={syncReports}
            disabled={loading || !isOnline}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Check Pending Reports'}
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4">Report ID</th>
                <th className="p-4">Type</th>
                <th className="p-4">Person</th>
                <th className="p-4">Location</th>
                <th className="p-4">Details</th>
                <th className="p-4">Photo</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b">
                  <td className="p-4 font-medium">{report.reportId}</td>
                  <td className="p-4 capitalize">{report.reportType}</td>
                  <td className="p-4">{report.personName}</td>
                  <td className="p-4">{report.location}</td>
                  <td className="max-w-xs whitespace-pre-wrap p-4 text-sm">
                    {report.description}
                    {report.familyId && <p>Family ID: {report.familyId}</p>}
                    {report.lastSeenTime && <p>Last seen: {report.lastSeenTime}</p>}
                    {report.foundTime && <p>Found time: {report.foundTime}</p>}
                  </td>
                  <td className="p-4">
                    {report.photo ? (
                      <img
                        src={URL.createObjectURL(report.photo)}
                        alt="Person"
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      'No photo'
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-sm ${
                      report.synced
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {report.synced ? 'Synced' : 'Pending'}
                    </span>
                  </td>
                </tr>
              ))}

              {reports.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    No reports stored yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Reports are stored locally on this device. Actual server synchronization
          will be connected when the backend API is ready.
        </p>
      </div>
    </div>
  )
}

export default OfflineSync
