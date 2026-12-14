
function Dashboard() {
  const cards = [
    { title: 'Registered Families', value: '0', icon: '👨‍👩‍👧‍👦' },
    { title: 'Active BLE Devices', value: '0', icon: '📡' },
    { title: 'Missing Person Cases', value: '0', icon: '🔍' },
    { title: 'Reunited Families', value: '0', icon: '🤝' },
  ]

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        SAFEConnect Dashboard
      </h1>

      <p className="mt-2 text-slate-500">
        Public Safety and Family Reunification System
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.title} className="rounded-xl bg-white p-6 shadow">
            <div className="text-3xl">{card.icon}</div>
            <h2 className="mt-4 text-sm text-slate-500">{card.title}</h2>
            <p className="mt-2 text-3xl font-bold text-blue-700">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
