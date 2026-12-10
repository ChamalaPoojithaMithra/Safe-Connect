from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict

class MemberIn(BaseModel):
    name: str
    age: int = Field(ge=0, le=120)
    category: str = "adult"

class FamilyIn(BaseModel):
    guardian_name: str
    guardian_phone: str
    members: list[MemberIn]

class BLEAssignIn(BaseModel):
    device_code: str
    member_id: int

class DetectionIn(BaseModel):
    device_id: str
    receiver_id: str
    zone_id: str
    rssi: int
    timestamp: datetime | None = None

class MissingIn(BaseModel):
    family_id: int | None = None
    member_id: int | None = None
    person_name: str
    age: int = 0
    clothing: str = ""
    last_seen_zone: str = ""

class FoundIn(BaseModel):
    approximate_age: int = 0
    clothing: str = ""
    location: str
    notes: str = ""

class CameraIn(BaseModel):
    camera_code: str
    zone_code: str
    location: str

class CandidateIn(BaseModel):
    case_id: int
    camera_code: str
    track_id: str
    similarity_score: float = Field(ge=0, le=100)
    attributes: str = "{}"
    clip_url: str = ""

class VolunteerIn(BaseModel):
    name: str
    phone: str
    zone_code: str

class AssignmentIn(BaseModel):
    volunteer_id: int
    case_id: int
    task: str

class StatusIn(BaseModel):
    status: str

class SafePointIn(BaseModel):
    name: str
    zone_code: str
    location: str

class ReunificationIn(BaseModel):
    case_id: int
    guardian_name: str
    verification_status: str = "pending"
    handover_notes: str = ""
