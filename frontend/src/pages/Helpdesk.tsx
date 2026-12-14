
import { useState } from 'react'

const initialCases = [
  { id: 'MISS-1001', person: 'Ravi Kumar', type: 'Missing', location: 'Main Ghat', status: 'Open', priority: 'High' },
  { id: 'FOUND-1002', person: 'Unknown child', type: 'Found', location: 'North Ghat', status: 'Under Review', priority: 'High' },
  { id: 'MISS-1003', person: 'Sita Devi', type: 'Missing', location: 'Zone 3', status: 'Searching', priority: 'Medium' },
]

function Helpdesk() {
  const [cases, setCases] = useState(initialCases)
  const [search, setSearch] = useState('')

  const updateStatus = (id: string, status: string) => {
    setCases(current =>
      current.map(item => item.id === id ? { ...item, status } : item)
    )
  }

  const filteredCases = cases.filter(item =>
    `${item.id} ${item.person} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">Helpdesk Dashboard</h1>
      <p className="mb-6 text-slate-600">
        View and manage missing-person and found-person reports.
      </p>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-slate-500">Total Cases</p>
          <h2 className="text-3xl font-bold">{cases.length}</h2>
        </div>
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-slate-500">Missing Cases</p>
          <h2 className="text-3xl font-bold text-red-600">
            {cases.filter(c => c.type === 'Missing').length}
          </h2>
        </div>
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-slate-500">Found Cases</p>
          <h2 className="text-3xl font-bold text-green-600">
            {cases.filter(c => c.type === 'Found').length}
          </h2>
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <h2 className="mb-4 text-xl font-semibold">Case Management</h2>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by case ID, person or location..."
          className="mb-4 w-full rounded-lg border p-3"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Case ID</th>
                <th className="p-3">Person</th>
                <th className="p-3">Type</th>
                <th className="p-3">Location</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.map(item => (
                <tr key={item.id} className="border-b">
                  <td className="p-3 font-medium">{item.id}</td>
                  <td className="p-3">{item.person}</td>
                  <td className="p-3">{item.type}</td>
                  <td className="p-3">{item.location}</td>
                  <td className="p-3">{item.priority}</td>
                  <td className="p-3">
                    <select
                      value={item.status}
                      onChange={e => updateStatus(item.id, e.target.value)}
                      className="rounded border p-2"
                    >
                      <option>Open</option>
                      <option>Under Review</option>
                      <option>Searching</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-5 text-center text-slate-500">
                    No matching cases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Demo data only. Case records and status changes are not saved to the backend.
        </p>
      </div>
    </div>
  )
}

export default Helpdesk
