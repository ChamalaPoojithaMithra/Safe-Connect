
import { useState, type FormEvent } from 'react'
import { saveOfflineReport } from '../offline/offlineDB'

function FoundReports() {
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [clothing, setClothing] = useState('')
  const [features, setFeatures] = useState('')
  const [location, setLocation] = useState('')
  const [foundTime, setFoundTime] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    try {
      const caseId = `FOUND-${Date.now().toString().slice(-6)}`

      await saveOfflineReport({
        reportId: caseId,
        reportType: 'found',
        personName: 'Unknown person',
        location,
        description: `Age: ${age}\nGender: ${gender || 'Not specified'}\nClothing: ${clothing}\nIdentifying features: ${features}`,
        age,
        gender,
        clothing,
        features,
        foundTime,
        photo: photo ?? undefined,
        createdAt: new Date().toISOString(),
        synced: false,
      })

      alert(`Found report saved!\nCase ID: ${caseId}\n\nDetails and photo are stored locally.`)

      setAge('')
      setGender('')
      setClothing('')
      setFeatures('')
      setLocation('')
      setFoundTime('')
      setPhoto(null)
      e.currentTarget.reset()
    } catch (error) {
      console.error(error)
      alert('Unable to save report. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Found Person Report
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Record details of a person found at the event.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block font-medium">Approximate Age</label>
            <input required type="number" min="0" value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter approximate age" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Gender</label>
            <select value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-lg border p-3">
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-medium">Clothing Details</label>
            <textarea required value={clothing}
              onChange={(e) => setClothing(e.target.value)}
              className="w-full rounded-lg border p-3"
              rows={3} placeholder="Describe clothing" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Identifying Features</label>
            <textarea value={features}
              onChange={(e) => setFeatures(e.target.value)}
              className="w-full rounded-lg border p-3"
              rows={3} placeholder="Describe identifying features" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Found Location</label>
            <input required value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter found location" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Found Time</label>
            <input required type="datetime-local" value={foundTime}
              onChange={(e) => setFoundTime(e.target.value)}
              className="w-full rounded-lg border p-3" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Person Photo</label>
            <input type="file" accept="image/*"
              onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
              className="w-full rounded-lg border p-3" />
            {photo && <p className="mt-1 text-sm text-gray-500">
              Selected: {photo.name}
            </p>}
          </div>

          <button type="submit" disabled={saving}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {saving ? 'Saving Report...' : 'Submit Found Report'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FoundReports
