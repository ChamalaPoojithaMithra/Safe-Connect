
import { useState, type FormEvent } from 'react'

function SafePoint() {
  const [personName, setPersonName] = useState('')
  const [caseId, setCaseId] = useState('')
  const [safePoint, setSafePoint] = useState('')
  const [guardianName, setGuardianName] = useState('')
  const [contact, setContact] = useState('')
  const [otpVerified, setOtpVerified] = useState(false)
  const [handoverCompleted, setHandoverCompleted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!otpVerified) {
      alert('Please complete guardian verification before handover.')
      return
    }

    setHandoverCompleted(true)
    alert('Demo: Reunification handover marked as completed.')
  }

  const resetForm = () => {
    setPersonName('')
    setCaseId('')
    setSafePoint('')
    setGuardianName('')
    setContact('')
    setOtpVerified(false)
    setHandoverCompleted(false)
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Safe Point & Reunification
        </h1>
        <p className="mb-6 text-slate-600">
          Record safe-point arrivals and guardian handovers.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-white p-6 shadow">
          <section>
            <h2 className="mb-4 text-xl font-semibold">Located Person Details</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block font-medium">Person Name</label>
                <input
                  required
                  value={personName}
                  onChange={e => setPersonName(e.target.value)}
                  placeholder="Enter person's name"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium">Case ID</label>
                <input
                  required
                  value={caseId}
                  onChange={e => setCaseId(e.target.value)}
                  placeholder="Example: MISS-1001"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1 block font-medium">Safe Point Location</label>
                <select
                  required
                  value={safePoint}
                  onChange={e => setSafePoint(e.target.value)}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="">Select Safe Point</option>
                  <option>Main Ghat Safe Point</option>
                  <option>North Ghat Safe Point</option>
                  <option>Central Helpdesk</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">Guardian Details</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block font-medium">Guardian Name</label>
                <input
                  required
                  value={guardianName}
                  onChange={e => setGuardianName(e.target.value)}
                  placeholder="Enter guardian name"
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium">Guardian Contact</label>
                <input
                  required
                  type="tel"
                  value={contact}
                  onChange={e => setContact(e.target.value)}
                  placeholder="Enter contact number"
                  className="w-full rounded-lg border p-3"
                />
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-yellow-300 bg-yellow-50 p-4">
            <h2 className="font-semibold text-slate-800">Guardian Verification</h2>
            <p className="my-2 text-sm text-slate-600">
              In the real system, authorized staff must verify identity and
              guardian relationship using the approved verification process.
            </p>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={otpVerified}
                onChange={e => setOtpVerified(e.target.checked)}
                className="h-5 w-5"
              />
              <span className="font-medium">
                Demo verification acknowledged by authorized staff
              </span>
            </label>
          </section>

          <button
            type="submit"
            disabled={handoverCompleted}
            className="w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
          >
            Complete Reunification Handover
          </button>

          {handoverCompleted && (
            <div className="rounded-lg bg-green-100 p-4 text-green-800">
              Handover marked completed in this demo.
            </div>
          )}

          <button
            type="button"
            onClick={resetForm}
            className="w-full rounded-lg border px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Clear Form
          </button>

          <p className="text-sm text-slate-500">
            Demo only. Checking this box does not perform OTP verification or
            establish a guardian relationship. Real verification and handover
            records require authorized staff and backend integration.
          </p>
        </form>
      </div>
    </div>
  )
}

export default SafePoint
