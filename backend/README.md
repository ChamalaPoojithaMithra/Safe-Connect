# SAFEConnect – Member 2 Backend Starter

This is a runnable prototype backend scaffold for Member 2. It provides the core REST API modules and a shared contract for Members 1 and 3.

## 1. Setup in VS Code

Install Python 3.10+.

```bash
python -m venv venv
```

Windows PowerShell:
```powershell
.\venv\Scripts\Activate.ps1
```

Windows CMD:
```cmd
venv\Scripts\activate
```

Install packages:
```bash
pip install -r requirements.txt
```

Copy `.env.example` to `.env`. The default database is SQLite so the prototype runs immediately. For PostgreSQL, change DATABASE_URL, for example:
`postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/safeconnect`
and install `psycopg[binary]`.

Run:
```bash
uvicorn app.main:app --reload
```

Open:
- API: http://127.0.0.1:8000
- Swagger testing: http://127.0.0.1:8000/docs

## 2. Main API endpoints

| Module | Method | Endpoint |
|---|---|---|
| Family | POST | `/families/register` |
| Family | GET | `/families/{family_id}` |
| BLE assignment | POST | `/families/ble/assign-device` |
| BLE detection | POST | `/ble/detections` |
| BLE history | GET | `/ble/device/{device_id}/history` |
| Family BLE status | GET | `/ble/family/{family_id}/status` |
| Separation check | POST | `/ble/check-separation/{family_id}` |
| Missing case | POST | `/cases/missing` |
| Missing cases | GET | `/cases/missing` |
| Found report | POST | `/cases/found` |
| Case status | PUT | `/cases/{case_id}/status` |
| Camera register | POST | `/cameras/register` |
| AI search request | POST | `/ai/search-request` |
| AI candidate result | POST | `/ai/candidates` |
| Candidate list | GET | `/cases/{case_id}/candidates` |
| Candidate review | PUT | `/candidates/{candidate_id}/review` |
| Volunteer register | POST | `/volunteers/register` |
| Available volunteers | GET | `/volunteers/available` |
| Volunteer assignment | POST | `/volunteers/assign` |
| Assignment status | PUT | `/volunteers/assignments/{assignment_id}/status` |
| Safe Point | POST | `/safe-points` |
| Reunification record | POST | `/reunification` |
| Complete handover | POST | `/reunification/{record_id}/complete` |
| Dashboard | GET | `/admin/dashboard` |
| Demo login | POST | `/auth/login` |

## 3. Shared data contract for Member 3 (BLE)

Send HTTP POST to `/ble/detections` with JSON:
```json
{
  "device_id": "BLE103",
  "receiver_id": "R4",
  "zone_id": "ZONE04",
  "rssi": -65,
  "timestamp": "2026-12-10T10:25:00"
}
```
Use ISO-8601 timestamps. The backend accepts a missing timestamp and uses server time.

For MQTT, agree on topic `safeconnect/ble/detections` and publish the same JSON. The included HTTP endpoint is the ingestion contract; an MQTT subscriber still needs to be enabled/configured against your team's broker before hardware MQTT is live.

## 4. Shared data contract for Member 3 (AI)

Post candidate results to `/ai/candidates`:
```json
{
  "case_id": 1,
  "camera_code": "CAM04",
  "track_id": "TRACK105",
  "similarity_score": 82,
  "attributes": "{\"upper_clothing\":\"red\",\"lower_clothing\":\"black\"}",
  "clip_url": "http://your-ai-service/clip/track105"
}
```
A score is only a ranking aid, not an identity probability. Candidates must be reviewed by an authorised human. `/ai/search-request` is currently an integration placeholder; connect it to Member 3's actual AI service URL once agreed.

## 5. Shared data contract for Member 1 (React)

Use Axios with base URL `http://127.0.0.1:8000`. Open `/docs` to inspect exact request/response schemas. JSON field names are documented in `app/schemas.py`.

## 6. Important prototype limitations

- SQLite is the default for easy local startup; switch to PostgreSQL for team deployment.
- The separation check is a simple demonstration rule. Different zones do not prove a person is missing. Use freshness, receiver health, dwell time, configured thresholds and staff verification before escalating.
- The demo login is NOT production authentication. Replace it with user records, password hashing, role-based authorization and token validation.
- OTP/SMS delivery, WebSocket broadcasting, camera graph routing, image uploads, MQTT subscriber, retries and Alembic migrations are extension tasks before production.
- Do not use real people's sensitive data or CCTV footage in an unsecured demo. Restrict access and use consented/test data.
