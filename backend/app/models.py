from datetime import datetime
from sqlalchemy import String, Integer, DateTime, ForeignKey, Float, Boolean, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base

class Family(Base):
    __tablename__ = "families"
    id: Mapped[int] = mapped_column(primary_key=True)
    family_code: Mapped[str] = mapped_column(String(30), unique=True, index=True)
    guardian_name: Mapped[str] = mapped_column(String(100))
    guardian_phone: Mapped[str] = mapped_column(String(20))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    members = relationship("FamilyMember", back_populates="family", cascade="all, delete-orphan")

class FamilyMember(Base):
    __tablename__ = "family_members"
    id: Mapped[int] = mapped_column(primary_key=True)
    family_id: Mapped[int] = mapped_column(ForeignKey("families.id"))
    name: Mapped[str] = mapped_column(String(100))
    age: Mapped[int] = mapped_column(Integer)
    category: Mapped[str] = mapped_column(String(40), default="adult")
    family = relationship("Family", back_populates="members")
    devices = relationship("BLEDevice", back_populates="member")

class BLEDevice(Base):
    __tablename__ = "ble_devices"
    id: Mapped[int] = mapped_column(primary_key=True)
    device_code: Mapped[str] = mapped_column(String(40), unique=True, index=True)
    member_id: Mapped[int] = mapped_column(ForeignKey("family_members.id"))
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    member = relationship("FamilyMember", back_populates="devices")

class Zone(Base):
    __tablename__ = "zones"
    id: Mapped[int] = mapped_column(primary_key=True)
    zone_code: Mapped[str] = mapped_column(String(30), unique=True)
    name: Mapped[str] = mapped_column(String(100))

class BLEReceiver(Base):
    __tablename__ = "ble_receivers"
    id: Mapped[int] = mapped_column(primary_key=True)
    receiver_code: Mapped[str] = mapped_column(String(40), unique=True)
    zone_id: Mapped[int] = mapped_column(ForeignKey("zones.id"))
    online: Mapped[bool] = mapped_column(Boolean, default=True)

class Detection(Base):
    __tablename__ = "detection_history"
    id: Mapped[int] = mapped_column(primary_key=True)
    device_code: Mapped[str] = mapped_column(String(40), index=True)
    receiver_code: Mapped[str] = mapped_column(String(40))
    zone_code: Mapped[str] = mapped_column(String(30))
    rssi: Mapped[int] = mapped_column(Integer)
    detected_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, index=True)

class SeparationAlert(Base):
    __tablename__ = "separation_alerts"
    id: Mapped[int] = mapped_column(primary_key=True)
    family_id: Mapped[int] = mapped_column(ForeignKey("families.id"))
    details: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(30), default="pending")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class MissingCase(Base):
    __tablename__ = "missing_cases"
    id: Mapped[int] = mapped_column(primary_key=True)
    family_id: Mapped[int] = mapped_column(ForeignKey("families.id"), nullable=True)
    member_id: Mapped[int] = mapped_column(ForeignKey("family_members.id"), nullable=True)
    person_name: Mapped[str] = mapped_column(String(100))
    age: Mapped[int] = mapped_column(Integer, default=0)
    clothing: Mapped[str] = mapped_column(Text, default="")
    last_seen_zone: Mapped[str] = mapped_column(String(30), default="")
    status: Mapped[str] = mapped_column(String(30), default="open")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class FoundReport(Base):
    __tablename__ = "found_reports"
    id: Mapped[int] = mapped_column(primary_key=True)
    approximate_age: Mapped[int] = mapped_column(Integer, default=0)
    clothing: Mapped[str] = mapped_column(Text, default="")
    location: Mapped[str] = mapped_column(String(100))
    notes: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class Camera(Base):
    __tablename__ = "cctv_cameras"
    id: Mapped[int] = mapped_column(primary_key=True)
    camera_code: Mapped[str] = mapped_column(String(40), unique=True)
    zone_code: Mapped[str] = mapped_column(String(30))
    location: Mapped[str] = mapped_column(String(150))
    active: Mapped[bool] = mapped_column(Boolean, default=True)

class Candidate(Base):
    __tablename__ = "candidate_matches"
    id: Mapped[int] = mapped_column(primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("missing_cases.id"))
    camera_code: Mapped[str] = mapped_column(String(40))
    track_id: Mapped[str] = mapped_column(String(50))
    similarity_score: Mapped[float] = mapped_column(Float, default=0)
    attributes: Mapped[str] = mapped_column(Text, default="{}")
    clip_url: Mapped[str] = mapped_column(String(500), default="")
    review_status: Mapped[str] = mapped_column(String(30), default="pending")

class Volunteer(Base):
    __tablename__ = "volunteers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    phone: Mapped[str] = mapped_column(String(20), unique=True)
    zone_code: Mapped[str] = mapped_column(String(30))
    available: Mapped[bool] = mapped_column(Boolean, default=True)

class VolunteerAssignment(Base):
    __tablename__ = "volunteer_assignments"
    id: Mapped[int] = mapped_column(primary_key=True)
    volunteer_id: Mapped[int] = mapped_column(ForeignKey("volunteers.id"))
    case_id: Mapped[int] = mapped_column(ForeignKey("missing_cases.id"))
    task: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(30), default="assigned")

class SafePoint(Base):
    __tablename__ = "safe_points"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    zone_code: Mapped[str] = mapped_column(String(30))
    location: Mapped[str] = mapped_column(String(150))

class Reunification(Base):
    __tablename__ = "reunification_records"
    id: Mapped[int] = mapped_column(primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("missing_cases.id"))
    guardian_name: Mapped[str] = mapped_column(String(100))
    verification_status: Mapped[str] = mapped_column(String(30), default="pending")
    handover_notes: Mapped[str] = mapped_column(Text, default="")
    completed_at: Mapped[datetime] = mapped_column(DateTime, nullable=True)

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id: Mapped[int] = mapped_column(primary_key=True)
    action: Mapped[str] = mapped_column(String(100))
    detail: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
