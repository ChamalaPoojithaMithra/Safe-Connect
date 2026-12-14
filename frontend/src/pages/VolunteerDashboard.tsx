
import { useState } from 'react'

const initialTasks = [
  {
    id: 'TASK-001',
    title: 'Search for missing person',
    location: 'Main Ghat - Zone 1',
    priority: 'High',
    status: 'Assigned',
  },
  {
    id: 'TASK-002',
    title: 'Check BLE receiver area',
    location: 'North Ghat - Zone 2',
    priority: 'Medium',
    status: 'Assigned',
  },
  {
    id: 'TASK-003',
    title: 'Assist at Safe Point',
    location: 'Helpdesk - Zone 3',
    priority: 'Low',
    status: 'Assigned',
  },
]

function VolunteerDashboard() {
  const [tasks, setTasks] = useState(initialTasks)

  const updateTask = (id: string, status: string) => {
    setTasks(current =>
      current.map(task => task.id === id ? { ...task, status } : task)
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">
        Volunteer Dashboard
      </h1>
      <p className="mb-6 text-slate-600">
        View assignments and update your task progress.
      </p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          ['Total Tasks', tasks.length],
          ['Assigned', tasks.filter(t => t.status === 'Assigned').length],
          ['Completed', tasks.filter(t => t.status === 'Completed').length],
        ].map(([title, value]) => (
          <div key={title} className="rounded-xl bg-white p-5 shadow">
            <p className="text-slate-500">{title}</p>
            <h2 className="mt-2 text-3xl font-bold">{value}</h2>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {tasks.map(task => (
          <div key={task.id} className="rounded-xl bg-white p-5 shadow">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{task.title}</h2>
                <p className="text-sm text-slate-500">{task.id}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm ${
                task.priority === 'High'
                  ? 'bg-red-100 text-red-700'
                  : task.priority === 'Medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
              }`}>
                {task.priority} Priority
              </span>
            </div>

            <p className="mt-3">
              <strong>Location:</strong> {task.location}
            </p>
            <p className="mt-2">
              <strong>Status:</strong> {task.status}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => updateTask(task.id, 'In Progress')}
                disabled={task.status !== 'Assigned'}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-40"
              >
                Accept Task
              </button>
              <button
                onClick={() => updateTask(task.id, 'Completed')}
                disabled={task.status === 'Completed'}
                className="rounded-lg bg-green-600 px-4 py-2 text-white disabled:opacity-40"
              >
                Mark Completed
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm text-slate-500">
        Demo tasks only. Real volunteer assignments and updates will come from
        the backend.
      </p>
    </div>
  )
}

export default VolunteerDashboard
