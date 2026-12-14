
import { useState, type FormEvent } from 'react'
import { saveOfflineReport } from '../offline/offlineDB'

function MissingReports() {
  const [familyId, setFamilyId] = useState('')
  const [personName, setPersonName] = useState('')
  const [age, setAge] = useState('')
  const [description, setDescription] = useState('')
  const [lastSeenLocation, setLastSeenLocation] = useState('')
  const [lastSeenTime, setLastSeenTime] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    try {
      const caseId = `MISS-${Date.now().toString().slice(-6)}`

      await saveOfflineReport({
        reportId: caseId,
        reportType: 'missing',
        personName,
        location: lastSeenLocation,
        description,
        familyId,
        age,
        lastSeenTime,
        photo: photo ?? undefined,
        createdAt: new Date().toISOString(),
        synced: false,
      })

      alert(`Missing report saved!\nCase ID: ${caseId}\n\nDetails and photo are stored locally.`)

      setFamilyId('')
      setPersonName('')
      setAge('')
      setDescription('')
      setLastSeenLocation('')
      setLastSeenTime('')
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
          Missing Person Report
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Register details of a missing person.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block font-medium">Family ID</label>
            <input required value={familyId}
              onChange={(e) => setFamilyId(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter Family ID" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Person Name</label>
            <input required value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter person's name" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Age</label>
            <input required type="number" min="0" value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter age" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Description</label>
            <textarea required value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border p-3"
              rows={3} placeholder="Describe the missing person" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Last Seen Location</label>
            <input required value={lastSeenLocation}
              onChange={(e) => setLastSeenLocation(e.target.value)}
              className="w-full rounded-lg border p-3"
              placeholder="Enter last seen location" />
          </div>

          <div>
            <label className="mb-1 block font-medium">Last Seen Time</label>
            <input required type="datetime-local" value={lastSeenTime}
              onChange={(e) => setLastSeenTime(e.target.value)}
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
            {saving ? 'Saving Report...' : 'Submit Missing Report'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default MissingReports
