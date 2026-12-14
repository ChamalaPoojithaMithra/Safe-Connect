
import { useState } from 'react'

interface FamilyMember {
  name: string
  age: string
  category: string
  deviceId: string
}

function FamilyRegistration() {
  const [familyName, setFamilyName] = useState('')
  const [guardianName, setGuardianName] = useState('')
  const [contact, setContact] = useState('')
  const [members, setMembers] = useState<FamilyMember[]>([
    { name: '', age: '', category: 'Adult', deviceId: '' },
  ])

  const addMember = () => {
    setMembers([
      ...members,
      { name: '', age: '', category: 'Adult', deviceId: '' },
    ])
  }

  const updateMember = (
    index: number,
    field: keyof FamilyMember,
    value: string
  ) => {
    const updated = [...members]
    updated[index] = { ...updated[index], [field]: value }
    setMembers(updated)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const familyId = 'FAM-' + Date.now().toString().slice(-6)

    alert(`Family registered successfully!\nFamily ID: ${familyId}`)

    setFamilyName('')
    setGuardianName('')
    setContact('')
    setMembers([{ name: '', age: '', category: 'Adult', deviceId: '' }])
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-800">
          Family Registration
        </h1>
        <p className="mt-2 text-slate-500">
          Register families and their members in SAFEConnect.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-8 rounded-xl bg-white p-6 shadow"
        >
          <section>
            <h2 className="mb-5 text-xl font-semibold text-blue-700">
              Guardian Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Family Name
                </label>
                <input
                  required
                  value={familyName}
                  onChange={(e) => setFamilyName(e.target.value)}
                  className="w-full rounded-lg border p-3"
                  placeholder="Enter family name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Guardian Name
                </label>
                <input
                  required
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="w-full rounded-lg border p-3"
                  placeholder="Enter guardian name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Guardian Contact Number
                </label>
                <input
                  required
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full rounded-lg border p-3"
                  placeholder="Enter contact number"
                />
              </div>
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-blue-700">
                Family Members
              </h2>

              <button
                type="button"
                onClick={addMember}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                + Add Member
              </button>
            </div>

            {members.map((member, index) => (
              <div
                key={index}
                className="mb-5 rounded-lg border border-slate-200 p-5"
              >
                <h3 className="mb-4 font-semibold text-slate-700">
                  Member {index + 1}
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    required
                    value={member.name}
                    onChange={(e) =>
                      updateMember(index, 'name', e.target.value)
                    }
                    placeholder="Member name"
                    className="rounded-lg border p-3"
                  />

                  <input
                    required
                    type="number"
                    min="0"
                    value={member.age}
                    onChange={(e) =>
                      updateMember(index, 'age', e.target.value)
                    }
                    placeholder="Age"
                    className="rounded-lg border p-3"
                  />

                  <select
                    value={member.category}
                    onChange={(e) =>
                      updateMember(index, 'category', e.target.value)
                    }
                    className="rounded-lg border p-3"
                  >
                    <option>Adult</option>
                    <option>Child</option>
                    <option>Senior Citizen</option>
                    <option>Person Requiring Assistance</option>
                  </select>

                  <input
                    value={member.deviceId}
                    onChange={(e) =>
                      updateMember(index, 'deviceId', e.target.value)
                    }
                    placeholder="BLE Device ID"
                    className="rounded-lg border p-3"
                  />
                </div>
              </div>
            ))}
          </section>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Register Family
          </button>
        </form>
      </div>
    </div>
  )
}

export default FamilyRegistration
