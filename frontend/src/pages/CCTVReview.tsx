
import { useState } from 'react'

const initialCandidates = [
  {
    id: 'CCTV-001',
    camera: 'Main Ghat Camera',
    time: '10:30 AM',
    zone: 'Zone 1',
    confidence: '92%',
    status: 'Pending',
  },
  {
    id: 'CCTV-002',
    camera: 'North Ghat Camera',
    time: '11:15 AM',
    zone: 'Zone 2',
    confidence: '85%',
    status: 'Pending',
  },
  {
    id: 'CCTV-003',
    camera: 'Entry Gate Camera',
    time: '12:05 PM',
    zone: 'Zone 3',
    confidence: '78%',
    status: 'Pending',
  },
]

function CCTVReview() {
  const [candidates, setCandidates] = useState(initialCandidates)

  const updateStatus = (id: string, status: string) => {
    setCandidates(current =>
      current.map(item => item.id === id ? { ...item, status } : item)
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">CCTV Review</h1>
      <p className="mb-6 text-slate-600">
        Review AI-generated candidate matches before making a decision.
      </p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          ['Total Candidates', candidates.length],
          ['Pending Review', candidates.filter(c => c.status === 'Pending').length],
          ['Confirmed', candidates.filter(c => c.status === 'Confirmed').length],
        ].map(([title, value]) => (
          <div key={title} className="rounded-xl bg-white p-5 shadow">
            <p className="text-slate-500">{title}</p>
            <h2 className="mt-2 text-3xl font-bold">{value}</h2>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {candidates.map(candidate => (
          <div key={candidate.id} className="rounded-xl bg-white p-5 shadow">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{candidate.id}</h2>
                <p className="text-slate-600">{candidate.camera}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm ${
                candidate.status === 'Confirmed'
                  ? 'bg-green-100 text-green-700'
                  : candidate.status === 'Rejected'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-yellow-100 text-yellow-700'
              }`}>
                {candidate.status}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <p><strong>Zone:</strong> {candidate.zone}</p>
              <p><strong>Time:</strong> {candidate.time}</p>
              <p><strong>AI Match Score:</strong> {candidate.confidence}</p>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => updateStatus(candidate.id, 'Confirmed')}
                disabled={candidate.status !== 'Pending'}
                className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-40"
              >
                Confirm
              </button>
              <button
                onClick={() => updateStatus(candidate.id, 'Rejected')}
                disabled={candidate.status !== 'Pending'}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-40"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm text-slate-500">
        Demo only: candidate records and match scores are sample data.
        No actual CCTV footage or facial recognition is connected.
        Human review is required before any identity or reunification decision.
      </p>
    </div>
  )
}

export default CCTVReview
