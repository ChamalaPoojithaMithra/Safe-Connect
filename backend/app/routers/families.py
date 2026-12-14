import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Family, FamilyMember, BLEDevice
from app.schemas import FamilyIn, BLEAssignIn

router = APIRouter(prefix="/families", tags=["Families"])

@router.post("/register")
def register_family(data: FamilyIn, db: Session = Depends(get_db)):
    family = Family(family_code="FAM-" + uuid.uuid4().hex[:8].upper(),
                    guardian_name=data.guardian_name, guardian_phone=data.guardian_phone)
    db.add(family); db.flush()
    for item in data.members:
        db.add(FamilyMember(family_id=family.id, name=item.name, age=item.age, category=item.category))
    db.commit(); db.refresh(family)
    return {"family_id": family.id, "family_code": family.family_code,
            "members": [{"id": m.id, "name": m.name} for m in family.members]}

@router.get("/{family_id}")
def get_family(family_id: int, db: Session = Depends(get_db)):
    family = db.get(Family, family_id)
    if not family: raise HTTPException(404, "Family not found")
    return {"family_id": family.id, "family_code": family.family_code,
            "guardian_name": family.guardian_name, "guardian_phone": family.guardian_phone,
            "members": [{"id": m.id, "name": m.name, "age": m.age,
                         "devices": [d.device_code for d in m.devices]} for m in family.members]}

@router.post("/ble/assign-device")
def assign_device(data: BLEAssignIn, db: Session = Depends(get_db)):
    if not db.get(FamilyMember, data.member_id): raise HTTPException(404, "Member not found")
    if db.query(BLEDevice).filter_by(device_code=data.device_code).first():
        raise HTTPException(409, "Device ID already assigned")
    device = BLEDevice(device_code=data.device_code, member_id=data.member_id)
    db.add(device); db.commit(); db.refresh(device)
    return {"message": "Device assigned", "device_id": device.device_code, "member_id": device.member_id}
