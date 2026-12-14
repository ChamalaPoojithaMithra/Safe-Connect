
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const locations = [
  {
    name: 'Main Ghat Helpdesk',
    position: [16.5405, 80.8005] as [number, number],
    type: 'Helpdesk',
  },
  {
    name: 'BLE Receiver - Zone 1',
    position: [16.5415, 80.8020] as [number, number],
    type: 'BLE Receiver',
  },
  {
    name: 'Safe Point',
    position: [16.5395, 80.7990] as [number, number],
    type: 'Safe Point',
  },
  {
    name: 'CCTV Camera - Zone 2',
    position: [16.5425, 80.8010] as [number, number],
    type: 'CCTV Camera',
  },
]

const markerIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function EventMap() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-2 text-3xl font-bold text-slate-800">Event Map</h1>
      <p className="mb-6 text-slate-600">
        View important SAFEConnect locations and monitoring points.
      </p>

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {['Helpdesk', 'BLE Receiver', 'Safe Point', 'CCTV Camera'].map(type => (
          <div key={type} className="rounded-lg bg-white p-4 shadow">
            <p className="font-semibold">{type}</p>
            <p className="text-2xl font-bold text-blue-600">
              {locations.filter(location => location.type === type).length}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl bg-white p-3 shadow">
        <MapContainer
          center={[16.5405, 80.8005]}
          zoom={15}
          scrollWheelZoom
          style={{ height: '500px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {locations.map(location => (
            <Marker
              key={location.name}
              position={location.position}
              icon={markerIcon}
            >
              <Popup>
                <strong>{location.name}</strong>
                <br />
                Type: {location.type}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Demo map coordinates only. Replace them with verified event locations
        and live device data during integration.
      </p>
    </div>
  )
}

export default EventMap
